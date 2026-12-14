import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { SitePage } from '@/components/layout/SitePage'
import { mediaUrl } from '@/components/ui/content'
import { defaultLocale, isLocale, locales } from '@/i18n/locales'
import { isIndexable, siteOrigin } from '@/lib/environment'
import { getSite } from '@/lib/site-data'

export const dynamic = 'force-static'
export const revalidate = 900
export function generateStaticParams() { return [] }

type Props = { params: Promise<{ locale: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  const { seo, company } = await getSite(locale)
  const metadataBase = new URL(siteOrigin())
  const title = seo.meta?.title || company.name || 'Goliat Advice'
  const description = seo.meta?.description || undefined
  const image = mediaUrl(seo.meta?.image)
  const canonical = `/${locale}`
  const socialTitle = seo.socialTitle || title
  const socialDescription = seo.socialDescription || description
  const robots = { index: isIndexable(), follow: isIndexable() }
  return {
    metadataBase, title, description, robots,
    alternates: {
      canonical,
      languages: { ...Object.fromEntries(locales.map(language => [language, `/${language}`])), 'x-default': `/${defaultLocale}` },
    },
    openGraph: {
      title: socialTitle, description: socialDescription, url: canonical,
      locale: { pl: 'pl_PL', uk: 'uk_UA', en: 'en_GB' }[locale],
      type: 'website',
      siteName: company.name || undefined,
      images: image ? [{ url: image, alt: typeof seo.meta?.image === 'object' ? seo.meta?.image?.alt : undefined }] : undefined,
    },
    twitter: { card: image ? 'summary_large_image' : 'summary', title: socialTitle, description: socialDescription, images: image ? [image] : undefined },
  }
}

export default async function Page({ params }: Props) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  return <SitePage site={await getSite(locale)} locale={locale} />
}
