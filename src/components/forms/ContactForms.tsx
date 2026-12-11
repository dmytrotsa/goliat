'use client'

import { useEffect, useRef, useState, type FormEvent, type MouseEvent } from 'react'
import { useTranslations } from 'next-intl'
import type { Locale } from '@/i18n/locales'
import type { ContactSetting } from '@/payload-types'
import { topics, type Topic } from '@/lib/site-shared'
import { lines, Paragraph } from '@/components/ui/content'

type Labels = NonNullable<ContactSetting['form']>
type Result = 'invalid' | 'rate' | 'failed' | 'unavailable' | 'success'

type Common = {
  locale: Locale,
  form: Labels,
  consent: string,
  policyVersion: string,
}

export function ContactForm({ source, locale, form, consent, policyVersion, submit, note, initialTopic = 'other' }: Common & {
  source: 'main' | 'quick', submit?: string | null, note?: string | null, initialTopic?: Topic,
}) {
  const t = useTranslations('Site')
  const main = source === 'main'
  const [busy, setBusy] = useState(false)
  const [result, setResult] = useState<Result>()
  const [topic, setTopic] = useState<Topic>(main ? 'quote' : initialTopic)

  useEffect(() => {
    if (!main) return
    const chooseTopic = (event: Event) => {
      const chosen = (event as CustomEvent<Topic>).detail
      if (topics.includes(chosen)) setTopic(chosen)
      setResult(undefined)
    }
    window.addEventListener('goliat:contact-topic', chooseTopic)
    return () => window.removeEventListener('goliat:contact-topic', chooseTopic)
  }, [main])

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    if (busy) return
    const element = event.currentTarget
    const values = new FormData(element)
    setBusy(true)
    setResult(undefined)
    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...Object.fromEntries(values), source, locale, topic, policyVersion }),
      })
      const data = await response.json() as { status?: Result }
      if (response.ok && data.status === 'success') {
        element.reset()
        setTopic(main ? 'quote' : initialTopic)
        setResult('success')
      } else {
        const status = data.status
        setResult(status === 'rate' || status === 'invalid' || status === 'unavailable' ? status : 'failed')
      }
    } catch {
      setResult('failed')
    } finally {
      setBusy(false)
    }
  }

  const email = <label>{form.email || t('email')}
    <input name="email" type="email" autoComplete="email" maxLength={254} required={main} placeholder={form.emailPlaceholder || undefined} />
  </label>
  const phone = <label><span>{form.phone || t('phone')}{main ? ` ${t('optional')}` : ''}</span>
    <input name="phone" type="tel" autoComplete="tel" maxLength={30} placeholder={(main ? form.phonePlaceholder : form.quickPhonePlaceholder) || undefined} />
  </label>
  return <form id={main ? 'contact-form' : 'lead-form'} className={main ? undefined : 'lead-form'} onSubmit={send} onInput={() => setResult(undefined)}>
    {main ? <>
      <div className="form-row">
        <label>{form.name}<input name="name" autoComplete="name" required minLength={2} maxLength={120} placeholder={form.namePlaceholder || undefined} /></label>
        {email}
      </div>
      <div className="form-row">
        {phone}
        <label>{form.topic}
          <select name="topic" id="contact-topic" value={topic} onChange={event => setTopic(event.target.value as Topic)}>
            {topics.map(value => <option key={value} value={value}>{form.topics?.[value] || value}</option>)}
          </select>
        </label>
      </div>
      <label>{form.message}<textarea name="message" rows={5} required minLength={10} maxLength={4000} placeholder={form.messagePlaceholder || undefined} /></label>
    </> : <>
      {email}
      <div className="lead-or" aria-hidden="true"><span>{t('or')}</span></div>
      {phone}
      <Paragraph value={note} className="lead-form-note" />
    </>}
    <div hidden><label>Website<input name="website" autoComplete="off" tabIndex={-1} /></label></div>
    <div className="consent-row">
      <label><input name="consent" type="checkbox" required value="yes" /><span>{consent}</span></label>
      <a className="privacy-link" href={`/${locale}/privacy`} target={main ? undefined : '_blank'} rel={main ? undefined : 'noopener'}>{t('privacy')}</a>
    </div>
    <button className="button button-large" type="submit" disabled={busy}>{busy ? t('sending') : submit || form.submit || t('send')} <span aria-hidden="true">↗</span></button>
    <p className={main ? 'form-status' : `lead-form-status${result === 'success' ? ' is-info' : ''}`} role="status">
      {result ? (result === 'success' && form.success ? form.success : t(result)) : ''}
    </p>
  </form>
}

export function QuickContact({ quick, ...props }: Common & { quick?: ContactSetting['quick'] }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const t = useTranslations('Site')
  const [activeTopic, setActiveTopic] = useState<Topic>('other')
  const [opening, setOpening] = useState(0)

  useEffect(() => {
    const element = dialog.current
    if (!element) return
    function open(event: Event) {
      if (!element || element.open) return
      const topic = (event as CustomEvent<Topic>).detail
      setActiveTopic(topics.includes(topic) ? topic : 'other')
      setOpening(value => value + 1)
      element.showModal()
      document.body.classList.add('has-open-dialog')
    }
    window.addEventListener('goliat:open-contact', open)
    return () => {
      window.removeEventListener('goliat:open-contact', open)
      document.body.classList.remove('has-open-dialog')
    }
  }, [])

  function clickBackdrop(event: MouseEvent<HTMLDialogElement>) {
    if (event.target !== event.currentTarget) return
    const rect = event.currentTarget.getBoundingClientRect()
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) {
      event.currentTarget.close()
    }
  }

  return <dialog ref={dialog} className="lead-dialog" id="lead-dialog" aria-labelledby="lead-dialog-title" onClick={clickBackdrop} onClose={() => document.body.classList.remove('has-open-dialog')}>
    <button className="dialog-close lead-dialog-close" type="button" aria-label={t('close')} onClick={() => dialog.current?.close()}>×</button>
    <Paragraph className="eyebrow" value={quick?.eyebrow} />
    <h2 id="lead-dialog-title">{lines(quick?.title || t('phone'))}</h2>
    <Paragraph className="lead-dialog-intro" value={quick?.description} />
    <ContactForm key={opening} {...props} source="quick" initialTopic={activeTopic} submit={quick?.submit} note={quick?.note} />
  </dialog>
}
