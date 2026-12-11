import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { notFound } from 'next/navigation'
import { setRequestLocale } from 'next-intl/server'
import { isLocale } from '@/i18n/locales'
import '@/styles/fonts.css'
import '@/styles/site.css'

export const metadata: Metadata = { icons: { icon: '/assets/logo.png' } }

export default async function Layout({ children, params }: { children: ReactNode, params: Promise<{ locale: string }> }) {
  const { locale } = await params
  if (!isLocale(locale)) notFound()
  setRequestLocale(locale)
  return <html lang={locale}><body>{children}</body></html>
}
