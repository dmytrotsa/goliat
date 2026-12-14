const { SITE_URL, CRON_SECRET } = process.env

if (!SITE_URL || !CRON_SECRET) {
  console.error('Contact maintenance requires SITE_URL and CRON_SECRET.')
  process.exit(1)
}

try {
  const endpoint = new URL('/api/contact-maintenance', SITE_URL)
  if (endpoint.protocol !== 'https:') throw new Error('HTTPS required')

  const response = await fetch(endpoint, {
    headers: { Authorization: `Bearer ${CRON_SECRET}` },
    redirect: 'error',
    signal: AbortSignal.timeout(115_000),
  })

  if (!response.ok) {
    console.error(`Contact maintenance returned HTTP ${response.status}.`)
    process.exitCode = 1
  } else {
    console.log('Contact maintenance completed.')
  }
} catch {
  console.error('Contact maintenance could not reach the configured HTTPS endpoint.')
  process.exitCode = 1
}
