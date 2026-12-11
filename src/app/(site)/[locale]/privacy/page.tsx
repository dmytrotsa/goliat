import { RichText } from '@payloadcms/richtext-lexical/react'
import { getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { defaultLocale, isLocale, locales } from '@/i18n/locales'
import { isIndexable, siteOrigin } from '@/lib/environment'
import { getSite, hasPolicy } from '@/lib/site-data'

export const dynamic = 'force-static'
export const revalidate = 900
export function generateStaticParams() { return [] }

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const { contactSettings } = await getSite(locale)
  const t = await getTranslations({ locale, namespace: 'Site' })
  return {
    metadataBase: new URL(siteOrigin()),
    title: contactSettings.privacyTitle || t('privacy'),
    robots: { index: isIndexable(), follow: isIndexable() },
    alternates: {
      canonical: `/${locale}/privacy`,
      languages: { ...Object.fromEntries(locales.map(language => [language, `/${language}/privacy`])), 'x-default': `/${defaultLocale}/privacy` },
    },
  }
}

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const { contactSettings } = await getSite(locale)
  if (!contactSettings.privacyPolicy || !hasPolicy(contactSettings)) notFound()
  const t = await getTranslations({ locale, namespace: 'Site' })
  return <main className="section privacy-page">
    <a className="text-link" href={`/${locale}#contact`}>{t('website')}</a>
    <h1>{contactSettings.privacyTitle || t('privacy')}</h1>
    <RichText data={contactSettings.privacyPolicy} />
  </main>
}
