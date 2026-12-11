import path from 'node:path'
import { APIError, type CollectionConfig } from 'payload'
import { adminOnly, canEdit, editors, isAdmin, publicRead } from '@/access/roles'
import { systemGroup, text, topicOptions } from '@/fields/content'
import { bundledMedia } from '@/lib/bundled-media'
import { invalidateSite } from '@/lib/site-cache'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: { singular: 'Użytkownik', plural: 'Użytkownicy' },
  admin: { group: systemGroup, useAsTitle: 'email', hidden: ({ user }) => !isAdmin(user) },
  auth: { maxLoginAttempts: 5, lockTime: 15 * 60 * 1000, tokenExpiration: 8 * 60 * 60 },
  access: {
    admin: ({ req }) => canEdit(req.user),
    create: adminOnly, delete: adminOnly,
    read: ({ req }) => isAdmin(req.user) || (req.user ? { id: { equals: req.user.id } } : false),
    update: ({ req }) => isAdmin(req.user) || (req.user ? { id: { equals: req.user.id } } : false),
  },
  hooks: {
    beforeChange: [async ({ data, operation, req }) => {
      if (operation === 'create' && !req.user) {
        const { totalDocs } = await req.payload.count({ collection: 'users', req })
        if (totalDocs === 0) return { ...data, role: 'admin' }
      }
      return data
    }],
  },
  fields: [{
    name: 'role', label: 'Rola', type: 'select', required: true, defaultValue: 'editor',
    options: [{ label: 'Administrator', value: 'admin' }, { label: 'Redaktor', value: 'editor' }],
    access: { create: ({ req }) => isAdmin(req.user), update: ({ req }) => isAdmin(req.user) },
  }],
}

export const Media: CollectionConfig = {
  slug: 'media',
  labels: { singular: 'Plik', plural: 'Media' },
  admin: { group: systemGroup, useAsTitle: 'alt', defaultColumns: ['alt', 'filename', 'updatedAt'] },
  upload: {
    staticDir: path.resolve('.media'),
    filesRequiredOnCreate: false,
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'image/gif'],
  },
  access: { read: publicRead, create: editors, update: editors, delete: editors },
  hooks: {
    beforeChange: [({ data, operation }) => {
      if (operation === 'create' && !data.filename && !data.bundledName) {
        throw new APIError('Wybierz plik graficzny.', 400)
      }
      return data
    }],
    afterRead: [({ doc }) => {
      if (!doc.filename && typeof doc.bundledName === 'string' && Object.hasOwn(bundledMedia, doc.bundledName)) {
        const asset = bundledMedia[doc.bundledName as keyof typeof bundledMedia]
        doc.url = `/assets/${doc.bundledName}`
        doc.thumbnailURL = doc.url
        doc.width = asset[0]
        doc.height = asset[1]
      }
      return doc
    }],
    afterChange: [({ doc, req }) => { invalidateSite({ req }); return doc }],
    afterDelete: [invalidateSite],
  },
  fields: [
    text('alt', 'Tekst alternatywny', true),
    { name: 'bundledName', type: 'text', unique: true, admin: { hidden: true }, access: { create: () => false, update: () => false } },
  ],
}

export const ContactSubmissions: CollectionConfig = {
  slug: 'contact-submissions',
  labels: { singular: 'Zapytanie kontaktowe', plural: 'Zapytania kontaktowe' },
  admin: { group: systemGroup, defaultColumns: ['source', 'email', 'phone', 'topic', 'notification', 'createdAt'] },
  access: { read: adminOnly, create: () => false, update: adminOnly, delete: adminOnly },
  fields: [
    { name: 'source', label: 'Formularz', type: 'select', options: [{ label: 'Kontakt', value: 'main' }, { label: 'Szybki kontakt', value: 'quick' }], required: true },
    { name: 'name', label: 'Imię i nazwisko', type: 'text' },
    { name: 'email', label: 'E-mail', type: 'email' },
    { name: 'phone', label: 'Telefon', type: 'text' },
    { name: 'topic', label: 'Temat', type: 'select', options: topicOptions, required: true },
    { name: 'message', label: 'Wiadomość', type: 'textarea' },
    { name: 'locale', label: 'Język', type: 'select', options: ['pl', 'uk', 'en'], required: true },
    { name: 'consentAt', label: 'Data zgody', type: 'date', required: true, admin: { readOnly: true } },
    { name: 'policyVersion', label: 'Wersja polityki prywatności', type: 'text', required: true, admin: { readOnly: true } },
    { name: 'notification', label: 'Powiadomienie', type: 'select', options: [
      { value: 'pending', label: 'Oczekujące' }, { value: 'sent', label: 'Wysłane' },
    ], defaultValue: 'pending', required: true, index: true, admin: { readOnly: true } },
  ],
}
