import { createHmac } from 'node:crypto'
import { isIP } from 'node:net'
import { sql } from '@payloadcms/db-postgres'
import type { Payload } from 'payload'
import { z } from 'zod'
import { topicOptions } from '@/fields/content'
import { locales } from '@/i18n/locales'
import type { ContactSubmission } from '@/payload-types'
import { siteOrigin } from './environment'
import { topics } from './site-shared'
import { smtpConfigured } from './smtp'

const phone = z.string().trim().max(30).refine(value =>
  !value || (/^\+?[\d\s().-]+$/.test(value) && /^\d{7,15}$/.test(value.replace(/\D/g, ''))),
)
const emailAddress = z.email().max(254)
const address = z.union([z.literal(''), emailAddress])
const common = {
  email: z.string().trim().pipe(address).default(''),
  phone: phone.default(''),
  consent: z.literal('yes'),
  website: z.literal('').default(''),
  locale: z.enum(locales),
  topic: z.enum(topics),
  policyVersion: z.string().trim().min(1).max(100),
}

export const submissionSchema = z.discriminatedUnion('source', [
  z.object({
    ...common,
    source: z.literal('main'),
    name: z.string().trim().min(2).max(120),
    message: z.string().trim().min(10).max(4000),
  }).refine(value => Boolean(value.email)),
  z.object({ ...common, source: z.literal('quick') }).refine(value => Boolean(value.email || value.phone)),
])

const windowSeconds = 15 * 60

function trustedClientIP(headers: Headers) {
  const name = process.env.CONTACT_IP_HEADER || (process.env.VERCEL ? 'x-vercel-forwarded-for' : undefined)
  const value = name ? headers.get(name)?.trim() : undefined
  return value && isIP(value) ? value : null
}

export async function allowedByRateLimit(payload: Payload, headers: Headers, identities: string[]) {
  const ip = trustedClientIP(headers)
  const bucket = Math.floor(Date.now() / (windowSeconds * 1000))
  const keys: [string, number][] = ip ? [[`ip:${ip}`, 12]] : [['unknown-edge', 40]]
  keys.push(...identities.filter(Boolean).map(identity => [`person:${identity}`, 4] as [string, number]))

  return payload.db.drizzle.transaction(async tx => {
    for (const [identity, limit] of keys) {
      const key = createHmac('sha256', payload.secret).update(identity).digest('hex')
      const result = await tx.execute(sql`
        insert into goliat_contact_rate (identity, bucket, hits) values (${key}, ${bucket}, 1)
        on conflict (identity, bucket) do update set hits = goliat_contact_rate.hits + 1
        where goliat_contact_rate.hits < ${limit}
        returning hits
      `)
      if (!result.rows.length) return false
    }
    return true
  })
}

type NotificationSubmission = Pick<ContactSubmission, 'name' | 'email' | 'phone' | 'topic' | 'message' | 'source' | 'locale'> & {
  createdAt: Date | string
}

const formLabels: Record<ContactSubmission['source'], string> = {
  main: 'Formularz główny',
  quick: 'Szybki kontakt',
}
const localeLabels: Record<ContactSubmission['locale'], string> = {
  pl: 'Polski (PL)',
  uk: 'Ukraiński (UK)',
  en: 'Angielski (EN)',
}
const submissionDate = new Intl.DateTimeFormat('pl-PL', {
  timeZone: 'Europe/Warsaw',
  day: 'numeric', month: 'long', year: 'numeric',
  hour: '2-digit', minute: '2-digit', second: '2-digit', timeZoneName: 'short',
})

function escapeHTML(value: string) {
  return value.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;').replaceAll("'", '&#39;')
}

function contactNotification(submission: NotificationSubmission, submissionURL: string, logoURL: string) {
  const topic = topicOptions.find(option => option.value === submission.topic)?.label ?? 'Inne zapytanie'
  const sentAt = `${submissionDate.format(new Date(submission.createdAt))} (Europe/Warsaw)`
  const fields = [
    { label: 'Imię i nazwisko', value: submission.name },
    { label: 'Adres e-mail', value: submission.email },
    { label: 'Numer telefonu', value: submission.phone },
    { label: 'Temat', value: topic },
    { label: 'Formularz', value: formLabels[submission.source] },
    { label: 'Język strony', value: localeLabels[submission.locale] },
    { label: 'Data i godzina zgłoszenia', value: sentAt },
  ].filter((field): field is { label: string; value: string } => Boolean(field.value?.trim()))
  const message = submission.message?.trim() ? submission.message : undefined
  const heading = 'Nowe zgłoszenie kontaktowe'
  const linkLabel = 'Otwórz zgłoszenie w panelu Payload CMS'
  const details = fields.map(({ label, value }) => `
    <tr>
      <td style="padding:10px 0;border-bottom:1px solid #e0e0db;overflow-wrap:anywhere;word-break:break-word;">
        <div style="font-size:13px;font-weight:bold;color:#636b75;">${label}</div>
        <div style="margin-top:3px;" dir="auto">${escapeHTML(value)}</div>
      </td>
    </tr>`).join('')
  const messageHTML = message ? `
    <h2 style="margin:24px 0 8px;font-size:16px;line-height:24px;">Wiadomość</h2>
    <div dir="auto" style="padding:16px;background:#f8f7f2;border-left:3px solid #e4b13d;white-space:pre-wrap;overflow-wrap:anywhere;word-break:break-word;">${escapeHTML(message).replace(/\r\n|\r|\n/g, '<br>')}</div>` : ''

  return {
    subject: `Goliat Advice — ${topic}`,
    text: [
      `Goliat Advice\n${heading}`,
      fields.map(({ label, value }) => `${label}: ${value}`).join('\n'),
      ...(message ? [`Wiadomość\n${message}`] : []),
      `${linkLabel}\n${submissionURL}`,
    ].join('\n\n'),
    html: `<!doctype html>
<html lang="pl">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${heading}</title></head>
<body style="margin:0;padding:0;background:#f8f7f2;color:#181818;font-family:Arial,sans-serif;font-size:15px;line-height:1.55;">
  <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="background:#f8f7f2;">
    <tr><td align="center" style="padding:20px 12px;">
      <!--[if mso]><table role="presentation" width="600"><tr><td><![endif]-->
      <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="max-width:600px;table-layout:fixed;background:#ffffff;border:1px solid #e0e0db;">
        <tr><td style="padding:18px 24px;background:#181818;border-bottom:4px solid #e4b13d;color:#ffffff;">
          <img src="${escapeHTML(logoURL)}" width="150" height="50" alt="Goliat Advice" style="display:block;border:0;color:#ffffff;font-size:18px;font-weight:bold;">
        </td></tr>
        <tr><td style="padding:24px;">
          <h1 style="margin:0 0 12px;font-size:24px;line-height:1.25;">${heading}</h1>
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" style="table-layout:fixed;">${details}</table>
          ${messageHTML}
          <p style="margin:24px 0 0;">
            <a href="${escapeHTML(submissionURL)}" style="display:inline-block;padding:12px 16px;background:#e4b13d;color:#181818;font-weight:bold;text-decoration:none;">${linkLabel}</a>
          </p>
        </td></tr>
      </table>
      <!--[if mso]></td></tr></table><![endif]-->
    </td></tr>
  </table>
</body>
</html>`,
  }
}

export async function notifyContact(payload: Payload, id: number, recipient?: string | null) {
  const to = recipient || process.env.CONTACT_RECIPIENT
  if (!smtpConfigured || !to) return
  await payload.db.drizzle.transaction(async tx => {
    const pending = await tx.execute<NotificationSubmission>(sql`
      select name, email, phone, topic, message, source, locale, created_at as "createdAt"
      from contact_submissions where id = ${id} and notification = 'pending'
      for update skip locked
    `)
    const submission = pending.rows[0]
    if (!submission) return
    const replyTo = emailAddress.safeParse(submission.email)
    const origin = siteOrigin()
    await payload.sendEmail({
      to,
      replyTo: replyTo.success ? replyTo.data : undefined,
      ...contactNotification(submission, `${origin}/admin/collections/contact-submissions/${id}`, `${origin}/assets/logo.png`),
      messageId: `<goliat-contact-${id}@${new URL(origin).hostname}>`,
    })
    await tx.execute(sql`update contact_submissions set notification = 'sent' where id = ${id}`)
  })
}

export async function maintainContacts(payload: Payload) {
  const settings = await payload.findGlobal({ slug: 'contact-settings', depth: 0 })
  const retention = settings.retentionDays ?? 90
  const cutoff = new Date(Date.now() - retention * 86_400_000).toISOString()
  const deleted = await payload.delete({
    collection: 'contact-submissions',
    where: { createdAt: { less_than: cutoff } },
    depth: 0,
  })
  await payload.db.drizzle.execute(sql`
    delete from goliat_contact_rate where bucket < ${Math.floor(Date.now() / (windowSeconds * 1000)) - 1}
  `)
  const pending = await payload.find({
    collection: 'contact-submissions', where: { notification: { equals: 'pending' } },
    limit: 10, depth: 0, select: { notification: true }, sort: 'createdAt',
  })
  for (const { id } of pending.docs) {
    try {
      await notifyContact(payload, id, settings.recipient)
    } catch {
      payload.logger.warn('Contact notification retry failed; it remains pending.')
      break
    }
  }
  return { deleted: deleted.docs.length }
}
