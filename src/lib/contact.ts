import { createHmac } from 'node:crypto'
import { isIP } from 'node:net'
import { sql } from '@payloadcms/db-postgres'
import type { Payload } from 'payload'
import { z } from 'zod'
import { locales } from '@/i18n/locales'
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

export async function notifyContact(payload: Payload, id: number, recipient?: string | null) {
  const to = recipient || process.env.CONTACT_RECIPIENT
  if (!smtpConfigured || !to) return
  await payload.db.drizzle.transaction(async tx => {
    const pending = await tx.execute(sql`
      select email from contact_submissions where id = ${id} and notification = 'pending'
      for update skip locked
    `)
    const submission = pending.rows[0]
    if (!submission) return
    const replyTo = emailAddress.safeParse(submission.email)
    await payload.sendEmail({
      to,
      replyTo: replyTo.success ? replyTo.data : undefined,
      subject: 'Goliat Advice • nowe zgłoszenie',
      text: `Nowe zgłoszenie zapisano w panelu.\n\n${siteOrigin()}/admin/collections/contact-submissions/${id}`,
      messageId: `<goliat-contact-${id}@${new URL(siteOrigin()).hostname}>`,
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
