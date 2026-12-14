import { withPayload } from '@payloadcms/next/withPayload'
import createNextIntlPlugin from 'next-intl/plugin'
import type { NextConfig } from 'next'

const withNextIntl = createNextIntlPlugin('./src/i18n/request.ts')
const storage = process.env.S3_PUBLIC_URL ? new URL(process.env.S3_PUBLIC_URL) : undefined

const config: NextConfig = {
  poweredByHeader: false,
  outputFileTracingIncludes: {
    '/api/contact-maintenance': ['./scripts/contact-maintenance-cron.mjs'],
  },
  images: {
    remotePatterns: storage ? [{
      protocol: 'https',
      hostname: storage.hostname,
      port: storage.port,
      pathname: `${storage.pathname.replace(/\/$/, '')}/**`,
      search: '',
    }] : [],
    formats: ['image/webp'],
  },
  async redirects() {
    return [{ source: '/', destination: '/pl', permanent: true }]
  },
  async headers() {
    return ['/admin/:path*', '/api/:path*', '/:locale/preview'].map(source => ({
      source,
      headers: [{ key: 'X-Robots-Tag', value: 'noindex, nofollow' }],
    }))
  },
}

export default withPayload(withNextIntl(config))
