import type { MetadataRoute } from 'next'
import { defaultLocale, locales } from '@/i18n/locales'
import { isIndexable, siteOrigin } from '@/lib/environment'
import { getSite, hasPolicy } from '@/lib/site-data'

export const dynamic = 'force-static'
export const revalidate = 900

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  if (!isIndexable()) return []
  const { contactSettings } = await getSite(defaultLocale)
  const paths = hasPolicy(contactSettings) ? ['', '/privacy'] : ['']
  return paths.flatMap(path => {
    const languages = Object.fromEntries([...locales.map(locale => [locale, `${siteOrigin()}/${locale}${path}`]), ['x-default', `${siteOrigin()}/${defaultLocale}${path}`]])
    return locales.map(locale => ({ url: languages[locale], alternates: { languages } }))
  })
}
