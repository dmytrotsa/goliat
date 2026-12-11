import config from '@payload-config'
import { getPayload } from 'payload'
import { maintainContacts } from '../src/lib/contact'

const payload = await getPayload({ config })
try {
  const { deleted } = await maintainContacts(payload)
  payload.logger.info(`Removed ${deleted} expired contact submissions.`)
} finally {
  await payload.destroy()
}
