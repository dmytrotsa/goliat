'use client'

import type { MouseEvent } from 'react'
import { safeHref, type Topic } from '@/lib/site-shared'

export type ButtonContent = {
  label?: string | null,
  href?: string | null,
  mode?: 'link' | 'popup' | null,
  topic?: Topic | null,
}

export function Action({ action, className = 'button', arrow, popup, external }: {
  action?: ButtonContent | null,
  className?: string,
  arrow?: '↗' | '→',
  popup?: boolean,
  external?: boolean,
}) {
  if (!action?.label) return null
  const destination = safeHref(action.href) ? action.href : undefined
  const isPopup = popup && action.mode === 'popup'
  const label = <>{action.label}{arrow ? <span aria-hidden="true">{arrow}</span> : null}</>
  if (!isPopup && !destination) return null

  function activate(event: MouseEvent<HTMLAnchorElement | HTMLButtonElement>) {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return
    if (isPopup) {
      window.dispatchEvent(new CustomEvent('goliat:open-contact', { detail: action?.topic }))
    } else if (destination === '#contact' && action?.topic) {
      window.dispatchEvent(new CustomEvent('goliat:contact-topic', { detail: action.topic }))
    }
  }

  return isPopup
    ? <button className={className} type="button" onClick={activate} aria-haspopup="dialog">{label}</button>
    : <a className={className} href={destination} onClick={activate} target={external ? '_blank' : undefined} rel={external ? 'noopener noreferrer' : undefined}>{label}</a>
}
