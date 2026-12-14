export const anchors = ['home', 'partners', 'services', 'advantages', 'about', 'fleet', 'careers', 'reviews', 'contact'] as const
export const topics = ['quote', 'partnership', 'careers', 'other'] as const
export type Topic = typeof topics[number]

export function safeHref(value: unknown): value is string {
  if (typeof value !== 'string' || /[\s\\\u0000-\u001f]/u.test(value)) return false
  if (value.startsWith('#')) return /^#[a-z][a-z0-9-]*$/i.test(value)
  if (value.startsWith('/') && !value.startsWith('//')) return true
  return /^https?:\/\/[^/]+/i.test(value)
}
