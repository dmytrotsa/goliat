import { timingSafeEqual } from 'node:crypto'
import { getPayload } from 'payload'
import config from '@payload-config'
import { maintainContacts } from '@/lib/contact'

export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET
  const received = request.headers.get('authorization') || ''
  const expected = Buffer.from(`Bearer ${secret}`)
  const actual = Buffer.from(received)
  if (!secret || actual.length !== expected.length || !timingSafeEqual(actual, expected)) {
    return new Response(null, { status: 401 })
  }
  const payload = await getPayload({ config })
  const result = await maintainContacts(payload)
  return Response.json(result, { headers: { 'Cache-Control': 'no-store' } })
}
