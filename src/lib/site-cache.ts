import { revalidateTag } from 'next/cache'
import type { PayloadRequest } from 'payload'

export const siteTag = 'goliat-website'

export function invalidateSite({ req }: { req: PayloadRequest }) {
  // CLI scripts run outside Next. HTTP requests include the originating headers.
  if (!req.headers.has('host')) return
  revalidateTag(siteTag, { expire: 0 })
}
