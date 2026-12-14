import config from '@payload-config'
import { unstable_cache } from 'next/cache'
import { getPayload } from 'payload'
import { isAdmin } from '@/access/roles'
import type { Locale } from '@/i18n/locales'
import type { ContactSetting, User } from '@/payload-types'
import { siteTag } from './site-cache'

export async function readSite(locale: Locale, user?: User) {
  const payload = await getPayload({ config })
  const common = { locale, fallbackLocale: 'pl' as const, draft: Boolean(user), depth: 1, overrideAccess: false, user }
  const publicGlobal = { ...common, overrideAccess: true, draft: isAdmin(user) }
  const enabled = { enabled: { equals: true } }
  const list = { ...common, pagination: false, sort: ['order', 'id'], where: enabled }
  const [homepage, header, footer, company, contactSettings, seo, hero, services, advantages, team, fleet, careers, reviews, partners] = await Promise.all([
    payload.findGlobal({ slug: 'homepage', ...publicGlobal, draft: Boolean(user) }),
    payload.findGlobal({ slug: 'header', ...publicGlobal }),
    payload.findGlobal({ slug: 'footer', ...publicGlobal }),
    payload.findGlobal({ slug: 'company', ...publicGlobal, select: { name: true, email: true, phone: true, address: true, nip: true, regon: true, facebook: true, instagram: true, linkedin: true } }),
    payload.findGlobal({
      slug: 'contact-settings', ...publicGlobal,
      select: {
        mainEnabled: true, quickEnabled: true, quick: true, form: true, privacyPolicy: true,
        privacyTitle: true, consentLabel: true, policyVersion: true,
      },
    }),
    payload.findGlobal({ slug: 'seo-settings', ...publicGlobal }),
    payload.find({ collection: 'hero-slides', ...list }),
    payload.find({ collection: 'services', ...list }),
    payload.find({ collection: 'advantages', ...list }),
    payload.find({ collection: 'team', ...list }),
    payload.find({ collection: 'fleet', ...list }),
    payload.find({ collection: 'careers', ...list }),
    payload.find({ collection: 'testimonials', ...list, where: { ...enabled, verified: { equals: true } } }),
    payload.find({ collection: 'partners', ...list }),
  ])
  return {
    homepage, header, footer, company, contactSettings, seo,
    hero: hero.docs, services: services.docs, advantages: advantages.docs, team: team.docs,
    fleet: fleet.docs, careers: careers.docs, reviews: reviews.docs, partners: partners.docs,
  }
}

export const getSite = unstable_cache((locale: Locale) => readSite(locale), ['goliat-content'], {
  tags: [siteTag],
  revalidate: 900,
})

export type Site = Awaited<ReturnType<typeof readSite>>

export function hasPolicy(settings: Pick<ContactSetting, 'privacyPolicy' | 'policyVersion' | 'consentLabel'>) {
  return Boolean(settings.policyVersion?.trim() && settings.consentLabel?.trim() && settings.privacyPolicy?.root.children.length)
}
