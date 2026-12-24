import type { Access, FieldAccess, Where } from 'payload'

export type UserRole = 'super_admin' | 'editor' | 'contributor_pac'

interface RoleUser {
  id: string | number
  role?: UserRole
  pac?: string | number | { id: string | number } | null
}

const getUser = (req: { user?: unknown }): RoleUser | null => {
  return (req.user as RoleUser | null) ?? null
}

export const isSuperAdmin: Access = ({ req }) => {
  return getUser(req)?.role === 'super_admin'
}

export const isEditorOrAdmin: Access = ({ req }) => {
  const role = getUser(req)?.role
  return role === 'super_admin' || role === 'editor'
}

export const isAuthenticated: Access = ({ req }) => {
  return Boolean(getUser(req))
}

export const isSuperAdminField: FieldAccess = ({ req }) => {
  return getUser(req)?.role === 'super_admin'
}

export const isEditorOrAdminField: FieldAccess = ({ req }) => {
  const role = getUser(req)?.role
  return role === 'super_admin' || role === 'editor'
}

/**
 * Publik hanya bisa membaca artikel berstatus 'published'.
 * Redaktur/Admin bisa membaca semua.
 * Kontributor PAC bisa membaca artikel 'published' dan artikel buatannya sendiri.
 */
export const readPostsAccess: Access = ({ req }) => {
  const user = getUser(req)
  if (!user) {
    const query: Where = {
      status: {
        equals: 'published',
      },
    }
    return query
  }

  if (user.role === 'super_admin' || user.role === 'editor') {
    return true
  }

  const query: Where = {
    or: [
      {
        status: {
          equals: 'published',
        },
      },
      {
        author: {
          equals: user.id,
        },
      },
    ],
  }
  return query
}

/**
 * Editor/Admin bisa mengedit semua artikel.
 * Kontributor PAC hanya bisa mengedit artikel miliknya yang belum dipublikasikan.
 */
export const updatePostsAccess: Access = ({ req }) => {
  const user = getUser(req)
  if (!user) return false
  if (user.role === 'super_admin' || user.role === 'editor') return true

  const query: Where = {
    and: [
      {
        author: {
          equals: user.id,
        },
      },
      {
        status: {
          not_equals: 'published',
        },
      },
    ],
  }
  return query
}
