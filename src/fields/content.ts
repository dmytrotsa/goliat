import type { Field, GroupField } from 'payload'
import { defaultLocale, isLocale } from '@/i18n/locales'
import { anchors, safeHref, topics } from '@/lib/site-shared'

export const websiteGroup = 'Strona internetowa'
export const settingsGroup = 'Ustawienia'
export const systemGroup = 'System'
export const drafts = { drafts: true, maxPerDoc: 15 } as const

export function previewURL(locale?: string | null) {
  return `/api/site-preview?locale=${isLocale(locale) ? locale : defaultLocale}`
}

export function text(name: string, label: string, required = false): Field {
  return { name, label, type: 'text', localized: true, required }
}

export function multiline(name: string, label: string, required = false): Field {
  return { name, label, type: 'textarea', localized: true, required }
}

export function enabled(label = 'Widoczny na stronie'): Field {
  return { name: 'enabled', type: 'checkbox', defaultValue: true, label }
}

export function group(name: string, label: string, fields: Field[]): GroupField {
  return { name, label, type: 'group', fields }
}

export function image(name = 'image', label = 'Zdjęcie', required = false): Field {
  return { name, label, type: 'upload', relationTo: 'media', required }
}

export const address = (name: string, label: string, localized = false): Field => ({
  name, label, type: 'text', localized,
  validate: (value: string | null | undefined) => !value || safeHref(value) || 'Wpisz adres HTTP(S), ścieżkę lub kotwicę, np. #contact.',
})

export function action(name = 'action', label = 'Przycisk'): GroupField {
  return group(name, label, [
    text('label', 'Tekst'),
    address('href', 'Adres lub kotwica', true),
    { name: 'mode', type: 'select', label: 'Działanie', defaultValue: 'link', options: [
      { label: 'Przejdź do adresu', value: 'link' },
      { label: 'Otwórz szybki kontakt', value: 'popup' },
    ] },
    { name: 'topic', type: 'select', label: 'Temat formularza', options: topicOptions },
  ])
}

const topicLabels = ['Transport i wycena', 'Współpraca', 'Kariera', 'Inne pytanie']
export const topicOptions = topics.map((value, index) => ({ value, label: topicLabels[index] }))

export function menu(): Field {
  return {
    name: 'menu', label: 'Pozycje menu', type: 'array', fields: [
      text('label', 'Etykieta', true),
      {
        name: 'section', label: 'Sekcja strony', type: 'select',
        options: [...anchors],
      },
      address('href', 'Inny adres (opcjonalnie)', true),
    ],
  }
}

export function heading(fields: Field[] = []): Field[] {
  return [
    enabled(), text('eyebrow', 'Nadtytuł'), multiline('title', 'Nagłówek'),
    multiline('description', 'Opis'), ...fields,
  ]
}

export function topicsField(): Field {
  return group('topics', 'Tematy', topics.map((key, index) => text(key, topicLabels[index])))
}
