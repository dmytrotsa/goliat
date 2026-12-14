import { randomUUID } from 'node:crypto'
import { createLocalReq, getPayload } from 'payload'
import type { DataFromCollectionSlug, DataFromGlobalSlug, TypedLocale } from 'payload'
import config from '@payload-config'
import { locales } from '../src/i18n/locales'
import { bundledMedia } from '../src/lib/bundled-media'
import { alts, collectionData, companyBody, globals, homepage, localized } from './seed-content'

const payload = await getPayload({ config })
const req = await createLocalReq({}, payload)
const transaction = await payload.db.beginTransaction()
if (transaction === null) throw new Error('The seed requires a PostgreSQL transaction.')
req.transactionID = transaction

const media = new Map<string, number>()

function values(input: unknown, locale: TypedLocale): unknown {
  const resolved = localized(input, locale)
  function replaceAsset(value: unknown): unknown {
    if (typeof value === 'string') return media.get(value) ?? value
    if (Array.isArray(value)) return value.map(replaceAsset)
    if (value && typeof value === 'object') {
      return Object.fromEntries(Object.entries(value).map(([key, item]) => [key, replaceAsset(item)]))
    }
    return value
  }
  return replaceAsset(resolved)
}

function rows<T extends object>(list: T[]) {
  return list.map(row => ({ ...row, id: randomUUID() }))
}

function paragraph(value: string) {
  return {
    root: { children: [{
      children: [{ detail: 0, format: 0, mode: 'normal', style: '', text: value, type: 'text', version: 1 }],
      direction: 'ltr', format: '', indent: 0, type: 'paragraph', version: 1,
    }], direction: 'ltr', format: '', indent: 0, type: 'root', version: 1 },
  }
}

async function seedGlobal(slug: 'homepage' | keyof typeof globals, input: unknown) {
  const existing = await payload.findGlobal({ slug, draft: true, depth: 0, req })
  if (existing.createdAt || existing.updatedAt) return
  for (const locale of locales) {
    const data = values(input, locale) as DataFromGlobalSlug<typeof slug>
    if (slug === 'homepage') {
      const record = data as DataFromGlobalSlug<'homepage'>
      if (record.about) record.about.body = paragraph(companyBody[locale]) as typeof record.about.body
    }
    await payload.updateGlobal({ slug, data: { ...data, _status: 'published' }, locale, req })
  }
}

try {
  for (const filename of Object.keys(bundledMedia)) {
    const existing = await payload.find({ collection: 'media', where: { bundledName: { equals: filename } }, depth: 0, limit: 1, req })
    if (existing.docs[0]) {
      media.set(filename, existing.docs[0].id)
      continue
    }
    const alt = alts[filename] || { pl: 'Przykładowe logo klienta', en: 'Sample client logo', uk: 'Зразок логотипа клієнта' }
    const asset = await payload.create({ collection: 'media', data: { alt: alt.pl, bundledName: filename }, locale: 'pl', req })
    media.set(filename, asset.id)
    for (const locale of ['uk', 'en'] as const) {
      await payload.update({ collection: 'media', id: asset.id, data: { alt: alt[locale] }, locale, req })
    }
  }

  type SeedCollection = keyof typeof collectionData
  for (const slug of Object.keys(collectionData) as SeedCollection[]) {
    for (const [index, document] of collectionData[slug].entries()) {
      const sourceKey = `static-site-${slug}-${index + 1}`
      const existing = await payload.find({ collection: slug, where: { sourceKey: { equals: sourceKey } }, draft: true, depth: 0, limit: 1, req })
      if (existing.docs.length) continue

      const enabled = !('enabled' in document) || document.enabled !== false
      const input = {
        ...document,
        ...('specs' in document ? { specs: rows(document.specs) } : {}),
        sourceKey, order: (index + 1) * 10, enabled, _status: enabled ? 'published' : 'draft',
      }
      const initial = await payload.create({
        collection: slug, data: values(input, 'pl') as DataFromCollectionSlug<SeedCollection>,
        locale: 'pl', draft: !enabled, req,
      })
      for (const locale of ['uk', 'en'] as const) {
        await payload.update({
          collection: slug, id: initial.id, data: values(input, locale) as DataFromCollectionSlug<SeedCollection>,
          locale, draft: !enabled, req,
        })
      }
    }
  }
  await seedGlobal('homepage', homepage)
  await seedGlobal('header', { ...globals.header, menu: rows(globals.header.menu) })
  await seedGlobal('footer', { ...globals.footer, menu: rows(globals.footer.menu) })
  await seedGlobal('company', globals.company)
  await seedGlobal('contact-settings', globals['contact-settings'])
  await seedGlobal('seo-settings', globals['seo-settings'])
  await payload.db.commitTransaction(transaction)
  payload.logger.info('Imported the Goliat Advice content.')
} catch (error) {
  await payload.db.rollbackTransaction(transaction)
  throw error
} finally {
  await payload.destroy()
}
