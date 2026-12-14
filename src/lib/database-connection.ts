import { supabaseCa } from './supabase-ca'

const supabaseHost = /^(?:[a-z0-9-]+\.pooler\.supabase\.com|db\.[a-z0-9]+\.supabase\.co)$/i

export function databaseConnection(connectionString: string | undefined) {
  if (!connectionString) return { connectionString }

  let url: URL
  try {
    url = new URL(connectionString)
  } catch {
    throw new Error('DATABASE_URL must be a valid PostgreSQL URL.')
  }
  if (!supabaseHost.test(url.hostname)) return { connectionString }

  // node-postgres replaces the SSL object when SSL options are part of the URL.
  // Keep the bundled CA authoritative, including for URLs with old sslrootcert paths.
  for (const key of ['host', 'ssl', 'sslmode', 'sslcert', 'sslkey', 'sslrootcert', 'sslnegotiation', 'uselibpqcompat']) {
    url.searchParams.delete(key)
  }

  return { connectionString: url.href, ssl: { ca: supabaseCa, rejectUnauthorized: true } }
}
