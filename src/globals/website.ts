import type { GlobalConfig } from 'payload'
import { adminOnly, editors } from '@/access/roles'
import { action, address, drafts, group, heading, image, menu, multiline, previewURL, settingsGroup, text, topicsField, websiteGroup } from '@/fields/content'
import { invalidateSite } from '@/lib/site-cache'

type SiteGlobal = 'homepage' | 'header' | 'footer' | 'company' | 'contact-settings' | 'seo-settings'

function global(slug: SiteGlobal, label: string, fields: GlobalConfig['fields'], content = false): GlobalConfig {
  return {
    slug, label, fields,
    admin: { group: content ? websiteGroup : settingsGroup, preview: (_doc, { locale }) => previewURL(locale) },
    access: { read: content ? editors : adminOnly, readVersions: content ? editors : adminOnly, update: content ? editors : adminOnly },
    versions: { ...drafts, max: drafts.maxPerDoc },
    hooks: { afterChange: [({ doc, req }) => { invalidateSite({ req }); return doc }] },
  }
}

export const Homepage = global('homepage', 'Strona główna', [{
  type: 'tabs',
  tabs: [
    { label: 'Slider i Partnerzy', fields: [
      group('hero', 'Slider', heading()),
      group('partners', 'Partnerzy', heading()),
    ] },
    { label: 'Usługi i Dlaczego my', fields: [
      group('services', 'Usługi', heading()),
      group('advantages', 'Dlaczego my', heading()),
    ] },
    { label: 'O nas i Zespół', fields: [
      group('about', 'O nas', heading([{ name: 'body', type: 'richText', label: 'Treść', localized: true }])),
      group('team', 'Zespół', heading()),
    ] },
    { label: 'Flota i Kariera', fields: [
      group('cta', 'Baner kontaktowy', heading([image('image', 'Zdjęcie tła'), action()])),
      group('fleet', 'Flota', heading()),
      group('careers', 'Kariera', heading([text('areas', 'Nagłówek listy'), multiline('note', 'Dopisek'), action()])),
    ] },
    { label: 'Opinie i Kontakt', fields: [
      group('reviews', 'Opinie', heading()),
      group('contact', 'Sekcja kontaktowa', heading()),
    ] },
  ],
}], true)

export const Header = global('header', 'Menu', [
  image('logo', 'Logo'),
  { type: 'collapsible', label: 'Nawigacja', fields: [menu()] },
  action(),
])

export const Footer = global('footer', 'Stopka', [
  multiline('description', 'Opis firmy'), text('menuTitle', 'Nagłówek menu'), menu(),
  text('contactTitle', 'Nagłówek danych kontaktowych'), text('ctaTitle', 'Nagłówek przycisku'),
  multiline('ctaDescription', 'Opis kontaktu'), action(),
  text('copyright', 'Prawa autorskie'), text('backToTop', 'Powrót na górę'),
  action('credit', 'Podpis autora'),
])

export const Company = global('company', 'Dane firmy i media społecznościowe', [{
  type: 'tabs',
  tabs: [
    { label: 'Dane firmy', fields: [
      { name: 'name', label: 'Nazwa firmy', type: 'text' },
      { name: 'email', label: 'Adres e-mail', type: 'email' },
      { name: 'phone', label: 'Telefon', type: 'text' },
      { name: 'address', label: 'Adres siedziby', type: 'textarea' },
      { name: 'nip', label: 'NIP', type: 'text' },
      { name: 'regon', label: 'REGON', type: 'text' },
      { name: 'reviewNote', label: 'Uwagi do sprawdzenia', type: 'textarea', access: { read: ({ req }) => Boolean(req.user) } },
    ] },
    { label: 'Media społecznościowe', fields: [
      address('facebook', 'Facebook'),
      address('instagram', 'Instagram'),
      address('linkedin', 'LinkedIn'),
    ] },
  ],
}])

export const ContactSettings = global('contact-settings', 'Formularze kontaktowe', [{
  type: 'tabs', tabs: [
    { label: 'Formularz i okno', fields: [
      { name: 'mainEnabled', type: 'checkbox', label: 'Włącz formularz główny', defaultValue: false },
      { name: 'quickEnabled', type: 'checkbox', label: 'Włącz szybki kontakt', defaultValue: false },
      group('quick', 'Okno szybkiego kontaktu', [
        text('eyebrow', 'Nadtytuł'), multiline('title', 'Nagłówek'), multiline('description', 'Opis'),
        text('note', 'Dopisek'), text('submit', 'Przycisk'),
      ]),
      group('form', 'Teksty formularza', [
        text('name', 'Imię i nazwisko'), text('namePlaceholder', 'Podpowiedź: imię i nazwisko'),
        text('email', 'Adres e-mail'), text('emailPlaceholder', 'Podpowiedź: e-mail'),
        text('phone', 'Telefon'), text('phonePlaceholder', 'Podpowiedź: telefon'),
        text('quickPhonePlaceholder', 'Podpowiedź: telefon w oknie'),
        text('topic', 'Temat'), topicsField(),
        text('message', 'Wiadomość'), text('messagePlaceholder', 'Podpowiedź: wiadomość'),
        text('submit', 'Wyślij'), text('success', 'Potwierdzenie'),
      ]),
    ] },
    { label: 'Prywatność', fields: [
      text('consentLabel', 'Tekst zgody'),
      text('privacyTitle', 'Tytuł polityki prywatności'),
      { name: 'privacyPolicy', type: 'richText', label: 'Polityka prywatności', localized: true },
      { name: 'policyVersion', type: 'text', label: 'Wersja polityki prywatności', maxLength: 100 },
    ] },
    { label: 'Odbiorca i przechowywanie', fields: [
      { name: 'recipient', label: 'Odbiorca powiadomień SMTP', type: 'email', access: { read: ({ req }) => Boolean(req.user?.role === 'admin') } },
      { name: 'retentionDays', label: 'Usuń zgłoszenia po (dni)', type: 'number', defaultValue: 90, required: true,
        min: 1, max: 3650, validate: (value: number | null | undefined) => Number.isInteger(value) || 'Podaj liczbę całkowitą.',
        access: { read: ({ req }) => Boolean(req.user?.role === 'admin') } },
    ] },
  ],
}])

export const SEOSettings = global('seo-settings', 'SEO', [
  text('socialTitle', 'Tytuł Open Graph'), multiline('socialDescription', 'Opis Open Graph'),
])
