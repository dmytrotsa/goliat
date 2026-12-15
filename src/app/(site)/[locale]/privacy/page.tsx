import { RichText } from '@payloadcms/richtext-lexical/react'
import type { Metadata } from 'next'
import { getTranslations } from 'next-intl/server'
import { notFound } from 'next/navigation'
import { mediaUrl } from '@/components/ui/content'
import { defaultLocale, isLocale, locales } from '@/i18n/locales'
import { isIndexable, siteOrigin } from '@/lib/environment'
import { getSite, hasPolicy } from '@/lib/site-data'

export const dynamic = 'force-static'
export const revalidate = 900
export function generateStaticParams() { return [] }

type Props = { params: Promise<{ locale: string }> }

const socialMetadata = {
  pl: { locale: 'pl_PL', description: 'Dowiedz się, jak Goliat Advice przetwarza dane osobowe i jakie prawa Ci przysługują.' },
  uk: { locale: 'uk_UA', description: 'Дізнайтеся, як Goliat Advice обробляє персональні дані та які права ви маєте.' },
  en: { locale: 'en_GB', description: 'Learn how Goliat Advice handles personal data and how to exercise your privacy rights.' },
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const { company, contactSettings, seo } = await getSite(locale)
  const t = await getTranslations({ locale, namespace: 'Site' })
  const title = contactSettings.privacyTitle || t('privacy')
  const canonical = `/${locale}/privacy`
  const image = mediaUrl(seo.meta?.image)
  return {
    metadataBase: new URL(siteOrigin()),
    title,
    description: socialMetadata[locale].description,
    robots: { index: isIndexable(), follow: isIndexable() },
    alternates: {
      canonical,
      languages: { ...Object.fromEntries(locales.map(language => [language, `/${language}/privacy`])), 'x-default': `/${defaultLocale}/privacy` },
    },
    openGraph: {
      ...socialMetadata[locale], title, url: canonical, type: 'website', siteName: company.name || 'Goliat Advice',
      images: image ? [{ url: image, alt: typeof seo.meta?.image === 'object' ? seo.meta?.image?.alt : undefined }] : undefined,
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
