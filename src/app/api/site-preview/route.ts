import config from '@payload-config'
import { draftMode } from 'next/headers'
import { getPayload } from 'payload'
import { canEdit } from '@/access/roles'
import { defaultLocale, isLocale } from '@/i18n/locales'

export async function GET(request: Request) {
  const url = new URL(request.url)
  const requested = url.searchParams.get('locale')
  const locale = isLocale(requested) ? requested : defaultLocale
  const draft = await draftMode()
  if (url.searchParams.get('exit') === '1') {
    draft.disable()
    return new Response(null, { status: 303, headers: { Location: `/${locale}`, 'Cache-Control': 'no-store' } })
  }
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: request.headers })
  if (!canEdit(user)) return new Response(null, { status: 401 })
  draft.enable()
  return new Response(null, { status: 303, headers: { Location: `/${locale}/preview`, 'Cache-Control': 'no-store' } })
}
