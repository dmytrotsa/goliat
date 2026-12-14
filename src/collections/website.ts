import type { CollectionConfig, Field } from 'payload'
import { editors, published } from '@/access/roles'
import { action, drafts, enabled, image, multiline, previewURL, text, websiteGroup } from '@/fields/content'
import { invalidateSite } from '@/lib/site-cache'

type ContentSlug = 'hero-slides' | 'services' | 'advantages' | 'team' | 'fleet' | 'careers' | 'testimonials' | 'partners'

function collection(slug: ContentSlug, label: string, singular: string, fields: Field[]): CollectionConfig {
  return {
    slug,
    labels: { singular, plural: label },
    admin: {
      group: websiteGroup, useAsTitle: 'title',
      defaultColumns: ['title', 'enabled', 'order', '_status'],
      preview: (_doc, { locale }) => previewURL(locale),
    },
    access: { read: published, readVersions: editors, create: editors, update: editors, delete: editors },
    versions: drafts,
    defaultSort: 'order',
    hooks: { afterChange: [({ doc, req }) => { invalidateSite({ req }); return doc }], afterDelete: [invalidateSite] },
    fields: [
      { name: 'enabled', type: 'checkbox', label: 'Pokaż na stronie', defaultValue: true, admin: { position: 'sidebar' } },
      { name: 'order', type: 'number', label: 'Kolejność', defaultValue: 0, required: true, min: 0, admin: { position: 'sidebar' } },
      { name: 'reviewNote', type: 'textarea', label: 'Uwagi do sprawdzenia', admin: { position: 'sidebar' }, access: { read: ({ req }) => Boolean(req.user) } },
      { name: 'sourceKey', type: 'text', unique: true, admin: { hidden: true } },
      ...fields,
    ],
  }
}

export const HeroSlides = collection('hero-slides', 'Slider', 'Slajd', [
  multiline('title', 'Nagłówek', true), text('eyebrow', 'Nadtytuł'), multiline('description', 'Opis'),
  image('image', 'Zdjęcie tła', true), action('primary', 'Przycisk główny'), action('secondary', 'Przycisk dodatkowy'),
])
export const Services = collection('services', 'Usługi', 'Usługa', [
  text('title', 'Nazwa usługi', true), multiline('description', 'Opis'), image('image', 'Ikona'),
])
export const Advantages = collection('advantages', 'Dlaczego my', 'Atut', [
  text('title', 'Nagłówek', true), multiline('description', 'Opis'), image(),
])
export const Team = collection('team', 'Zespół', 'Osoba', [
  { name: 'title', label: 'Imię i nazwisko', type: 'text', required: true },
  text('position', 'Stanowisko'), multiline('description', 'Opis'), image('image', 'Zdjęcie pracownika'),
])
export const Fleet = collection('fleet', 'Flota', 'Pozycja floty', [
  multiline('title', 'Nagłówek', true), text('eyebrow', 'Nadtytuł'), multiline('description', 'Opis'), image(),
  { name: 'specs', type: 'array', label: 'Parametry', fields: [text('label', 'Nazwa', true), text('value', 'Wartość', true)] },
  action(),
])
export const Careers = collection('careers', 'Kariera', 'Obszar współpracy', [
  text('title', 'Nazwa', true), multiline('description', 'Opis'),
])
export const Testimonials = collection('testimonials', 'Opinie', 'Opinia', [
  { name: 'title', label: 'Autor', type: 'text', required: true },
  text('company', 'Firma lub branża'), multiline('quote', 'Treść opinii', true), image('image', 'Zdjęcie autora'),
  { ...enabled('Zatwierdzona opinia'), name: 'verified', defaultValue: false } as Field,
])
export const Partners = collection('partners', 'Partnerzy', 'Partner', [
  text('title', 'Nazwa', true), image('image', 'Logo', true),
])
