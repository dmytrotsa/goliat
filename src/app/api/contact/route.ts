import { after } from 'next/server'
import { getPayload } from 'payload'
import config from '@payload-config'
import { defaultLocale } from '@/i18n/locales'
import { allowedByRateLimit, notifyContact, submissionSchema } from '@/lib/contact'
import { siteOrigin } from '@/lib/environment'
import { hasPolicy } from '@/lib/site-data'

const maxBytes = 24 * 1024
const reply = (status: string, code: number) => Response.json({ status }, { status: code, headers: { 'Cache-Control': 'no-store' } })

async function readBody(request: Request) {
  const reader = request.body?.getReader()
  if (!reader) throw new Error('Empty request')
  const decoder = new TextDecoder()
  let size = 0
  let body = ''
  while (true) {
    const { value, done } = await reader.read()
    if (done) return JSON.parse(body + decoder.decode()) as unknown
    size += value.byteLength
    if (size > maxBytes) {
      await reader.cancel()
      throw new Error('Request too large')
    }
    body += decoder.decode(value, { stream: true })
  }
}

export async function POST(request: Request) {
  if (request.headers.get('origin') !== siteOrigin() || request.headers.get('sec-fetch-site') === 'cross-site') return reply('invalid', 403)
  if (request.headers.get('content-type')?.split(';')[0] !== 'application/json') return reply('invalid', 415)
  if (Number(request.headers.get('content-length')) > maxBytes) return reply('invalid', 413)

  let input: unknown
  try {
    input = await readBody(request)
  } catch {
    return reply('invalid', 400)
  }
  const parsed = submissionSchema.safeParse(input)
  if (!parsed.success) return reply('invalid', 400)

  const value = parsed.data
  try {
    const payload = await getPayload({ config })
    const settings = await payload.findGlobal({ slug: 'contact-settings', locale: value.locale, fallbackLocale: defaultLocale, depth: 0 })
    if (!hasPolicy(settings) || (value.source === 'main' ? !settings.mainEnabled : !settings.quickEnabled)) {
      return reply('unavailable', 503)
    }
    if (value.policyVersion !== settings.policyVersion) return reply('invalid', 409)
    const allowed = await allowedByRateLimit(payload, request.headers, [value.email.toLowerCase(), value.phone.replace(/\D/g, '')])
    if (!allowed) return reply('rate', 429)
    const submission = await payload.create({
      collection: 'contact-submissions',
      data: {
        source: value.source, locale: value.locale, topic: value.topic, notification: 'pending',
        name: value.source === 'main' ? value.name : undefined,
        message: value.source === 'main' ? value.message : undefined,
        email: value.email || undefined, phone: value.phone || undefined,
        consentAt: new Date().toISOString(), policyVersion: value.policyVersion,
      },
    })
    after(async () => {
      try {
        await notifyContact(payload, submission.id, settings.recipient)
      } catch {
        payload.logger.warn('Contact notification failed; it remains pending.')
      }
    })
    return reply('success', 201)
  } catch {
    console.error('Unable to store a contact submission.')
    return reply('failed', 503)
  }
}
