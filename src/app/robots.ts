import type { MetadataRoute } from 'next'
import { isIndexable, siteOrigin } from '@/lib/environment'

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', ...(isIndexable() ? { allow: '/', disallow: ['/admin', '/api/', '/*/preview'] } : { disallow: '/' }) },
    sitemap: `${siteOrigin()}/sitemap.xml`,
  }
}
