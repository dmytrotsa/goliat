import { fileURLToPath } from 'node:url'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { seoPlugin } from '@payloadcms/plugin-seo'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { s3Storage } from '@payloadcms/storage-s3'
import { pl } from '@payloadcms/translations/languages/pl'
import { APIError, buildConfig } from 'payload'
import sharp from 'sharp'
import { ContactSubmissions, Media, Users } from './collections/system'
import { Advantages, Careers, Fleet, HeroSlides, Partners, Services, Team, Testimonials } from './collections/website'
import { Company, ContactSettings, Footer, Header, Homepage, SEOSettings } from './globals/website'
import { defaultLocale, languageNames, locales } from './i18n/locales'
import { databaseConnection } from './lib/database-connection'
import { siteOrigin } from './lib/environment'
import { smtpAdapter } from './lib/smtp'

const inSource = (file: string) => fileURLToPath(new URL(file, import.meta.url))
const { S3_BUCKET, S3_ENDPOINT, S3_ACCESS_KEY_ID, S3_SECRET_ACCESS_KEY, S3_PUBLIC_URL } = process.env
const storageEnabled = Boolean(S3_BUCKET && S3_ENDPOINT && S3_ACCESS_KEY_ID && S3_SECRET_ACCESS_KEY)

Media.hooks = {
  ...Media.hooks,
  beforeOperation: [({ args, req }) => {
    if (req.file && !storageEnabled && process.env.ALLOW_LOCAL_MEDIA !== 'true') {
      throw new APIError('Skonfiguruj magazyn S3 dla plików.', 503)
    }
    return args
  }],
}

export default buildConfig({
  secret: process.env.PAYLOAD_SECRET || '',
  serverURL: siteOrigin(),
  cors: [siteOrigin()],
  csrf: [siteOrigin()],
  i18n: { supportedLanguages: { pl }, fallbackLanguage: 'pl' },
  localization: {
    locales: locales.map(code => ({ code, label: languageNames[code] })),
    defaultLocale, fallback: true,
  },
  admin: {
    user: Users.slug,
    meta: { titleSuffix: ' | Goliat Advice', robots: 'noindex, nofollow' },
    importMap: { baseDir: inSource('./') },
    components: { graphics: { Logo: '@/components/layout/AdminBrand#Logo', Icon: '@/components/layout/AdminBrand#Icon' } },
  },
  db: postgresAdapter({
    pool: { ...databaseConnection(process.env.DATABASE_URL), max: 5, idleTimeoutMillis: 10_000 },
    push: false,
    migrationDir: inSource('./migrations'),
  }),
  editor: lexicalEditor(),
  email: smtpAdapter,
  sharp,
  upload: { limits: { fileSize: 10 * 1024 * 1024 } },
  graphQL: { disable: true },
  typescript: { outputFile: inSource('./payload-types.ts') },
  collections: [HeroSlides, Services, Advantages, Team, Fleet, Careers, Testimonials, Partners, Media, Users, ContactSubmissions],
  globals: [Homepage, Header, Footer, Company, ContactSettings, SEOSettings],
  plugins: [
    seoPlugin({
      globals: ['seo-settings'], uploadsCollection: 'media', tabbedUI: true,
      fields: ({ defaultFields }) => defaultFields.map(field =>
        'name' in field && field.name === 'image' ? { ...field, localized: false } : field,
      ),
    }),
    s3Storage({
      enabled: storageEnabled,
      alwaysInsertFields: true,
      bucket: S3_BUCKET || 'goliat-media',
      collections: {
        media: S3_PUBLIC_URL ? {
          disablePayloadAccessControl: true,
          generateFileURL: ({ filename, prefix }) => {
            const key = [prefix, filename].filter(Boolean).join('/').split('/').map(encodeURIComponent).join('/')
            return `${S3_PUBLIC_URL.replace(/\/$/, '')}/${key}`
          },
        } : true,
      },
      config: {
        endpoint: S3_ENDPOINT,
        forcePathStyle: process.env.S3_FORCE_PATH_STYLE !== 'false',
        region: process.env.S3_REGION || 'auto',
        credentials: S3_ACCESS_KEY_ID && S3_SECRET_ACCESS_KEY
          ? { accessKeyId: S3_ACCESS_KEY_ID, secretAccessKey: S3_SECRET_ACCESS_KEY } : undefined,
      },
    }),
  ],
})
