import config from '@payload-config'
import { draftMode, headers } from 'next/headers'
import { notFound } from 'next/navigation'
import { getPayload } from 'payload'
import { canEdit } from '@/access/roles'
import { SitePage } from '@/components/layout/SitePage'
import { isLocale } from '@/i18n/locales'
import { readSite } from '@/lib/site-data'

export const dynamic = 'force-dynamic'
export const metadata = { robots: { index: false, follow: false } }

export default async function Preview({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale) || !(await draftMode()).isEnabled) notFound()
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: await headers() })
  if (!user || !canEdit(user)) notFound()
  return <SitePage site={await readSite(locale, user)} locale={locale} preview />
}
