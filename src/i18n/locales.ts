export const locales = ['pl', 'uk', 'en'] as const
export type Locale = typeof locales[number]
export const defaultLocale: Locale = 'pl'

export const languageNames: Record<Locale, string> = {
  pl: 'Polski',
  uk: 'Українська',
  en: 'English',
}

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && locales.some(locale => locale === value)
}
