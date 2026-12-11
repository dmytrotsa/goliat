import config from '@payload-config'
import { getPayload } from 'payload'

const { GOLIAT_ADMIN_EMAIL, GOLIAT_ADMIN_PASSWORD } = process.env
if (!GOLIAT_ADMIN_EMAIL || !GOLIAT_ADMIN_PASSWORD || GOLIAT_ADMIN_PASSWORD.length < 14) {
  throw new Error('Set GOLIAT_ADMIN_EMAIL and a GOLIAT_ADMIN_PASSWORD of at least 14 characters.')
}
const payload = await getPayload({ config })
try {
  const { totalDocs } = await payload.count({ collection: 'users' })
  if (totalDocs) throw new Error('An account already exists. Manage additional accounts through /admin.')
  await payload.create({ collection: 'users', data: { email: GOLIAT_ADMIN_EMAIL, password: GOLIAT_ADMIN_PASSWORD, role: 'admin' } })
  payload.logger.info('Initial administrator created.')
} finally {
  await payload.destroy()
}
