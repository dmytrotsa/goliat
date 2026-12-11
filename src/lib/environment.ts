export function siteOrigin() {
  const url = new URL(process.env.SITE_URL || 'http://localhost:3000')
  if (!['http:', 'https:'].includes(url.protocol)) throw new Error('SITE_URL must use HTTP or HTTPS.')
  return url.origin
}

export const isIndexable = () => process.env.SITE_INDEXABLE === 'true'
