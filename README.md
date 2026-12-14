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

Set `DATABASE_URL` and paste the random value into `PAYLOAD_SECRET` locally. Set `SITE_URL` to the exact browser origin, such as `http://localhost:3000`. Use a database dedicated to this app. For Supabase, use the session pooler on port 5432 or the direct connection when reachable. Percent-encode the database password and use the database owner or an equivalent migration role during migrations. Keep the Supabase Data API disabled for this dedicated project. [Supabase database connections](https://supabase.com/docs/guides/database/connecting-to-postgres)

```sh
npm run migrate
npm run seed
npm run dev
```

Open [the Polish homepage](http://localhost:3000/pl) and [the administration panel](http://localhost:3000/admin). A fresh database exposes Payload’s first-user screen. Before making a deployment reachable, create the first administrator over a trusted connection or run `npm run admin:create` with `GOLIAT_ADMIN_EMAIL` and `GOLIAT_ADMIN_PASSWORD` injected from a secret manager or your shell. The command accepts a password of at least 14 characters and stops if a user exists. Keep bootstrap credentials out of tracked files and shell history.

Use the Supabase Storage settings below to test real media uploads locally. For local-only uploads, set `ALLOW_LOCAL_MEDIA=true` and leave S3 unconfigured. These files go in the ignored `.media/` directory.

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

A successful response means PostgreSQL stored the enquiry. SMTP sends a notification with a private admin link and uses the visitor’s address as `Reply-To` when supplied. Delivery errors leave the record waiting for retry. The main and quick forms share server validation, a honeypot, a request-size limit and a PostgreSQL-backed rate limiter. Configure `CONTACT_IP_HEADER` only if a trusted edge overwrites that header. Vercel has a built-in value. An unconfigured edge uses a shared fallback bucket alongside the per-contact limit. The site stores keyed rate-limit hashes briefly and omits client IP addresses from the submission itself.

Set the retention period under **Odbiorca i przechowywanie**. An administrator can also delete individual submissions directly. Run maintenance hourly with `npm run contacts:maintain` or send a scheduled GET request to `/api/contact-maintenance` with an `Authorization: Bearer …` header and the configured `CRON_SECRET`. Maintenance deletes expired submissions and old rate-limit counters and retries pending notifications in batches of ten. Keep the requested schedule running for automatic retention. Production SMTP uses TLS, with STARTTLS for port 587 or direct TLS for port 465. A local SMTP capture server can be used to test both forms and password reset without sending external email.

For Hostinger Email, use `SMTP_HOST=smtp.hostinger.com`, `SMTP_PORT=465` and `SMTP_SECURE=true`. Set `SMTP_USER` and `SMTP_FROM` to the verified mailbox and store its password in hPanel. [Hostinger Email settings](https://www.hostinger.com/support/1575756-how-to-get-email-account-configuration-details-for-hostinger-email/)

In **Advanced → Cron Jobs**, schedule `0 * * * *` (UTC). For a Node.js cron job, use the app’s actual Home directory and domain in this command. The bearer secret is read from the application environment file and stays out of the cron command and its output. [Hostinger Node.js cron jobs](https://www.hostinger.com/support/how-to-run-cron-jobs-for-node-js-websites-at-hostinger/)

```sh
/opt/alt/alt-nodejs24/root/bin/node --env-file=/home/USER/domains/DOMAIN/hbuilds/config/.env /home/USER/domains/DOMAIN/hbuilds/current/nodejs/scripts/contact-maintenance-cron.mjs
```

## Environment variables

| Variable | Purpose |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string. The application supplies the trust anchor and verifies the hostname for Supabase. |
| `PAYLOAD_SECRET` | Random CMS signing secret used for a single environment |
| `SITE_URL` | Exact public origin used for metadata, preview, same-origin form validation and CMS authentication |
| `SITE_INDEXABLE` | Set to `true` for the approved production site. Defaults to blocked indexing |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE` | SMTP hostname, port and direct TLS setting |
| `SMTP_USER`, `SMTP_PASSWORD`, `SMTP_FROM` | SMTP credentials and verified sender address |
| `CONTACT_RECIPIENT` | Default fallback recipient, overridden by the published CMS setting |
| `CONTACT_IP_HEADER` | Trusted ingress header containing a single client IP |
| `CRON_SECRET` | Separate random token for scheduled contact maintenance |
| `S3_BUCKET`, `S3_REGION`, `S3_ENDPOINT` | Media bucket, region and S3-compatible endpoint |
| `S3_ACCESS_KEY_ID`, `S3_SECRET_ACCESS_KEY` | Server-side Supabase Storage S3 key pair with access to the project’s buckets |
| `S3_PUBLIC_URL` | Optional HTTPS bucket delivery URL or custom domain |
| `S3_FORCE_PATH_STYLE` | S3 path-style addressing, enabled by default |
| `ALLOW_LOCAL_MEDIA` | Enables temporary local media storage when explicit, for development |

### Supabase Storage

Create a private `goliat-media` bucket and enable S3 protocol in **Storage → Configuration → S3**. Copy the dashboard’s region and direct S3 endpoint (`https://<project-ref>.storage.supabase.co/storage/v1/s3`). Generate an S3 key pair for the server and store it in hPanel or the ignored local environment file. Set `S3_FORCE_PATH_STYLE=true`, `ALLOW_LOCAL_MEDIA=false`, and leave `S3_PUBLIC_URL` empty so Payload serves the files through its media route. Existing published assets ship once in `public/assets/`. New uploads and replacements use Supabase Storage. [Supabase S3 authentication](https://supabase.com/docs/guides/storage/s3/authentication)

### Supabase TLS on Hostinger

Use `postgresql://postgres.<project-ref>:<encoded-password>@<session-pooler-host>:5432/postgres?sslmode=verify-full` for `DATABASE_URL`. The public Supabase root certificate is embedded in the server bundle, so builds and restarts use the same trust anchor without a deployment-specific file path. Use the URL above in hPanel with no `sslrootcert` path. When Supabase rotates its root, replace the bundled public certificate with the dashboard download, verify its fingerprint, and redeploy. [Supabase TLS setup](https://supabase.com/docs/guides/platform/ssl-enforcement)

## Build and hosting

```sh
npm run typecheck
npm run lint
npm run build
npm start
```

**Hostinger.** Select the Node.js web app, Node.js 24.x (minimum 24.22.3), the Next.js preset, npm, and the repository root. Set `npm run build` as the build command, `.next` as the output directory if requested, and `npm start` where a start command is available. The build script uses Webpack for Hostinger’s Next.js 16 build environment. Configure Supabase PostgreSQL, Supabase Storage, and SMTP in hPanel. Set `SITE_URL` to the canonical HTTPS origin and redirect alternate hostnames to it. Run migrations, the first seed, and first-user creation from a trusted local shell or deployment job before the indexable build. Schedule hourly contact maintenance with an authenticated request to `/api/contact-maintenance` through Hostinger Cron Jobs or an external scheduler. Enable `SITE_INDEXABLE` and redeploy after verifying the site and both contact forms. [Hostinger Next.js build requirements](https://www.hostinger.com/support/how-to-fix-next-js-16-turbopack-build-errors-on-hostinger/)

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
