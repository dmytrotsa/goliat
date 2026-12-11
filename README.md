# Goliat Advice

One Next.js application serves the public site and the Polish Payload administration panel at `/admin`. Content is available at `/pl`, `/uk`, and `/en`. The root redirects to Polish, and missing translations fall back to Polish.

## Local setup

Use Node.js 24.22.3 or later in the 24.x line, or Node.js 22.23.5 or later in the 22.x line. The application uses npm and PostgreSQL. Supabase and other hosted PostgreSQL services work with the same connection string as a local database.

```sh
nvm use
npm ci
cp .env.example .env.local
openssl rand -hex 32
```

Set `DATABASE_URL` and paste the random value into `PAYLOAD_SECRET` locally. Set `SITE_URL` to the exact browser origin, such as `http://localhost:3000`. Use a database dedicated to this app. For Supabase, use the direct connection when reachable or the session pooler on port 5432. Retain the provider’s SSL options and use the database owner or an equivalent migration role during migrations.

```sh
npm run migrate
npm run seed
npm run dev
```

Open [the Polish homepage](http://localhost:3000/pl) and [the administration panel](http://localhost:3000/admin). A fresh database exposes Payload’s first-user screen. Before making a deployment reachable, create the first administrator over a trusted connection or run `npm run admin:create` with `GOLIAT_ADMIN_EMAIL` and `GOLIAT_ADMIN_PASSWORD` injected from a secret manager or your shell. The command accepts a password of at least 14 characters and stops if a user exists. Keep bootstrap credentials out of tracked files and shell history.

For local media uploads, set `ALLOW_LOCAL_MEDIA=true`. These files go in the ignored `.media/` directory. Hosted environments should use S3-compatible storage.

## Publishing and translating

- **Administrator** manages all groups, users, business and form settings, and submissions.
- **Redaktor** manages homepage sections, repeating content and media. Self-service account settings are available to each user.
- In **Strona internetowa → Strona główna**, use the tabs to edit section copy and visibility. Manage repeating items in their collections with **Kolejność** and **Pokaż na stronie**. The menu uses stable section anchors and omits links to disabled sections.
- Select a content locale in Payload. Save a draft, use **Podgląd** to inspect the saved draft in the same authenticated browser session, then publish. Publishing, unpublishing, deletion and editing media invalidate the public cache. The dynamic locale pages use on-demand ISR with a 15-minute refresh interval.
- The one-time import uses the published static site and supplied source. The seed can be rerun and skips records with existing import keys and globals already edited or imported. Run it before adding content to a fresh database. Use the CMS for later edits.
- The seed keeps sample reviews, sample client logos and the unnamed team slot as disabled drafts, with review notes. Reviews need **Zatwierdzona opinia**, a published status and visibility turned on before they appear. Replace sample logos with approved assets before enabling and publishing partner entries. Review the repeated advantage descriptions and road transport copy inherited from the source. Add the verified business email, registered address and social profile URLs in **Dane firmy i media społecznościowe**.
- To add a locale, add it to `src/i18n/locales.ts` and add a matching `src/messages/` file. Add the Open Graph locale in the home route metadata, create and review a PostgreSQL migration, regenerate the Payload types, and enter translations in the CMS. The public route, language menu, sitemap and hreflang use the shared locale list.

## Contact forms

In **Ustawienia → Formularze kontaktowe**, add the company-approved privacy policy, its version identifier, translations as available, and the consent text. Set a recipient under **Odbiorca i przechowywanie** or through `CONTACT_RECIPIENT`. Enable each form and publish. Both forms require the published policy and consent. The interface falls back to the contact anchors and shared company details until the corresponding form is enabled.

A successful response means PostgreSQL stored the enquiry. SMTP sends a notification with a private admin link. Delivery errors leave the record waiting for retry. The main and quick forms share server validation, a honeypot, a request-size limit and a PostgreSQL-backed rate limiter. Configure `CONTACT_IP_HEADER` only if a trusted edge overwrites that header. Vercel has a built-in value. An unconfigured edge uses a shared fallback bucket alongside the per-contact limit. The site stores keyed rate-limit hashes briefly and omits client IP addresses from the submission itself.

Set the retention period under **Odbiorca i przechowywanie**. An administrator can also delete individual submissions directly. Run maintenance hourly with `npm run contacts:maintain` or send a scheduled GET request to `/api/contact-maintenance` with an `Authorization: Bearer …` header and the configured `CRON_SECRET`. Maintenance deletes expired submissions and old rate-limit counters and retries pending notifications in batches of ten. Keep the requested schedule running for automatic retention. Production SMTP uses TLS, with STARTTLS for port 587 or direct TLS for port 465. A local SMTP capture server can be used to test both forms and password reset without sending external email.

## Environment variables

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string with the provider’s TLS parameters |
| `PAYLOAD_SECRET` | Random CMS signing secret used for a single environment |
| `SITE_URL` | Exact public origin used for metadata, preview, same-origin form validation and CMS authentication |
| `SITE_INDEXABLE` | Set to `true` for the approved production site. Defaults to blocked indexing |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE` | SMTP hostname, port and direct TLS setting |
| `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM` | SMTP credentials and verified sender address |
| `CONTACT_RECIPIENT` | Default fallback recipient, overridden by the published CMS setting |
| `CONTACT_IP_HEADER` | Trusted ingress header containing a single client IP |
| `CRON_SECRET` | Separate random token for scheduled contact maintenance |
| `S3_BUCKET`, `S3_REGION`, `S3_ENDPOINT` | Media bucket, region and S3-compatible endpoint |
| `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY` | Bucket-scoped credentials |
| `S3_PUBLIC_URL` | Optional HTTPS bucket delivery URL or custom domain |
| `S3_FORCE_PATH_STYLE` | S3 path-style addressing, enabled by default |
| `ALLOW_LOCAL_MEDIA` | Enables temporary local media storage when explicit, for development |

With Cloudflare R2, use the account S3 API endpoint, region `auto`, and a bucket-scoped token. With no `S3_PUBLIC_URL`, Payload serves bucket files through its media endpoint. An HTTPS delivery domain is optional and is allowlisted for Next’s optimizer at build time. The adapter uses the same database schema in either mode, and existing published web assets ship once in `public/assets/`. The Media entries for those files reference the bundled originals. Replacing a media item with an uploaded file uses the configured storage provider.

## Build and hosting

```sh
npm run typecheck
npm run lint
npm run build
npm start
```

**Hostinger.** Select the Node.js web-app hosting product and the 24.x runtime. Check that the selected patch meets the package’s minimum requirement. Select Next.js, the repository root, `npm run build` as the build command, and `npm start` where a start command is available. The build script uses Webpack for compatibility with Hostinger’s Next.js 16 build environment. Set runtime environment variables in hPanel and provision external PostgreSQL, S3 media, and SMTP. Run migrations, the first seed, and first-user creation from a trusted local shell or deployment job pointing at the production database before the indexable build. Schedule contact maintenance with an authenticated request to `/api/contact-maintenance` through Hostinger Cron Jobs or an external scheduler. Standard Next.js runtime output is used. [Hostinger Next.js build requirements](https://www.hostinger.com/support/how-to-fix-next-js-16-turbopack-build-errors-on-hostinger/)

**Vercel.** Import the same project with the Next.js preset and Node.js 24.x. Set a separate PostgreSQL database and media bucket for previews. Set `SITE_URL` per environment to the actual origin used for validation. A stable preview alias makes this easier to maintain. Keep preview indexing disabled. Run migrations and the initial seed before smoke testing the hostname. Schedule authenticated contact maintenance using Vercel Cron or another scheduler supported by the hosting plan. See [Hostinger Node.js deployment](https://www.hostinger.com/support/how-to-deploy-a-nodejs-website-in-hostinger/) and [Hostinger runtime selection](https://www.hostinger.com/support/how-to-select-the-node-js-version-for-your-application/).

## Schema changes and backups

Use the following workflow against a development database. Review the generated SQL, include the migration and schema snapshot in the change, then run `npm run migrate` once per environment before releasing compatible application code.

```sh
npm run generate:types
npm run generate:importmap
npm run migrate:create -- describe-the-change
npm run migrate
npm run migrate:status
```

Back up the external PostgreSQL database with the provider’s snapshots or `pg_dump` in custom format. Back up or version the S3 bucket separately. Store both securely, since the database contains private submissions and authentication records. Keep credentials and the Payload secret in your secret manager. To restore, load the database into an empty PostgreSQL database with `pg_restore`, restore the matching bucket and object keys, point an isolated deployment at the restored resources, run `npm run migrate:status`, and verify login, media, and published content before switching the public origin. Apply the same retention requirements to backups.
