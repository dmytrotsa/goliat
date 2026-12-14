import type { Access } from 'payload'

function role(user: object | null | undefined) {
  return user && 'role' in user ? user.role : undefined
}

export const isAdmin = (user: object | null | undefined) => role(user) === 'admin'
export const canEdit = (user: object | null | undefined) => isAdmin(user) || role(user) === 'editor'
export const adminOnly: Access = ({ req }) => isAdmin(req.user)
export const editors: Access = ({ req }) => canEdit(req.user)
export const publicRead: Access = () => true
export const published: Access = ({ req }) => canEdit(req.user) || { _status: { equals: 'published' } }
