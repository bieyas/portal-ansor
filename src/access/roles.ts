import type { Access, FieldAccess, Where } from 'payload'

export type UserRole = 'super_admin' | 'admin' | 'redaktur' | 'kontributor'
export type ScopeLevel = 'pc' | 'pac' | 'pr'

export interface CustomPermissions {
  canPublishPosts?: boolean | null
  canSetHeadline?: boolean | null
  canManageCategories?: boolean | null
  canManageDocuments?: boolean | null
  canManageOrgProfile?: boolean | null
  canManageSiteSettings?: boolean | null
  canManageEventsGlobal?: boolean | null
  canManageUsersInScope?: boolean | null
  canUseSystemUpdate?: boolean | null
}

export interface RoleUser {
  id: string | number
  role?: UserRole | string
  scopeLevel?: ScopeLevel | string
  pac?: string | number | { id: string | number } | null
  ranting?: string | number | { id: string | number } | null
  customPermissions?: CustomPermissions | null
}

export function extractId(rel: unknown): string | number | null {
  if (rel === null || rel === undefined) return null
  if (typeof rel === 'string' || typeof rel === 'number') return rel
  if (typeof rel === 'object' && 'id' in rel) {
    const id = (rel as { id?: string | number }).id
    return id !== undefined && id !== null ? id : null
  }
  return null
}

export function getRoleUser(req: { user?: unknown }): RoleUser | null {
  return (req.user as RoleUser | null) ?? null
}

export function getEffectiveScope(user: RoleUser | null): ScopeLevel {
  if (!user) return 'pr'
  if (user.role === 'super_admin' || user.role === 'redaktur') return 'pc'
  if (user.scopeLevel === 'pc' || user.scopeLevel === 'pac' || user.scopeLevel === 'pr') {
    return user.scopeLevel
  }
  if (user.role === 'admin') return 'pc'
  return 'pac'
}

export function hasCustomPermission(
  user: RoleUser | null,
  perm: keyof CustomPermissions,
): boolean {
  if (!user) return false
  if (user.role === 'super_admin') return true
  return Boolean(user.customPermissions?.[perm])
}

export function canPublishPosts(user: RoleUser | null): boolean {
  if (!user) return false
  if (user.role === 'super_admin') return true
  if (user.role === 'redaktur') return true
  if (user.role === 'admin') {
    const scope = getEffectiveScope(user)
    if (scope === 'pc' || scope === 'pac') return true
  }
  return Boolean(user.customPermissions?.canPublishPosts)
}

export function canSetHeadline(user: RoleUser | null): boolean {
  if (!user) return false
  if (user.role === 'super_admin' || user.role === 'redaktur') return true
  if (user.role === 'admin' && getEffectiveScope(user) === 'pc') return true
  return Boolean(user.customPermissions?.canSetHeadline)
}

export function canUseSystemUpdate(user: RoleUser | null): boolean {
  if (!user) return false
  return user.role === 'super_admin' || Boolean(user.customPermissions?.canUseSystemUpdate)
}

export function getRoleDisplayLabel(user: {
  role?: string | null
  scopeLevel?: string | null
}): string {
  if (user.role === 'super_admin') return 'Superadmin'
  if (user.role === 'redaktur' || user.role === 'editor') return 'Redaktur PC'
  if (user.role === 'admin') {
    if (user.scopeLevel === 'pac') return 'Admin PAC'
    if (user.scopeLevel === 'pr') return 'Admin PR'
    return 'Admin PC'
  }
  if (user.role === 'kontributor' || user.role === 'contributor_pac') {
    return user.scopeLevel === 'pr' ? 'Kontributor PR' : 'Kontributor PAC'
  }
  return 'Pengguna'
}

// ============================================================================
// Basic Guards
// ============================================================================

export const isAuthenticated: Access = ({ req }) => Boolean(getRoleUser(req))

export const isSuperAdmin: Access = ({ req }) => getRoleUser(req)?.role === 'super_admin'

export const isSuperAdminField: FieldAccess = ({ req }) =>
  getRoleUser(req)?.role === 'super_admin'

export const isAdminPCOrSuper: Access = ({ req }) => {
  const user = getRoleUser(req)
  if (!user) return false
  if (user.role === 'super_admin') return true
  return user.role === 'admin' && getEffectiveScope(user) === 'pc'
}

export const isAdminPCOrSuperField: FieldAccess = ({ req }) => {
  const user = getRoleUser(req)
  if (!user) return false
  if (user.role === 'super_admin') return true
  return user.role === 'admin' && getEffectiveScope(user) === 'pc'
}

export const canSetHeadlineField: FieldAccess = ({ req }) => canSetHeadline(getRoleUser(req))

export const canManageCategories: Access = ({ req }) => {
  const user = getRoleUser(req)
  if (!user) return false
  if (user.role === 'super_admin' || user.role === 'redaktur') return true
  if (user.role === 'admin' && getEffectiveScope(user) === 'pc') return true
  return Boolean(user.customPermissions?.canManageCategories)
}

export const canManageDocuments: Access = ({ req }) => {
  const user = getRoleUser(req)
  if (!user) return false
  if (user.role === 'super_admin') return true
  if (user.role === 'admin' && getEffectiveScope(user) === 'pc') return true
  return Boolean(user.customPermissions?.canManageDocuments)
}

export const canManageOrgProfile: Access = ({ req }) => {
  const user = getRoleUser(req)
  if (!user) return false
  if (user.role === 'super_admin') return true
  if (user.role === 'admin' && getEffectiveScope(user) === 'pc') return true
  return Boolean(user.customPermissions?.canManageOrgProfile)
}

export const canManageSiteSettings: Access = ({ req }) => {
  const user = getRoleUser(req)
  if (!user) return false
  if (user.role === 'super_admin') return true
  return Boolean(user.customPermissions?.canManageSiteSettings)
}

// ============================================================================
// Posts (Berita & Khazanah) — Isolasi PC / PAC / PR
// ============================================================================

export const readPostsAccess: Access = ({ req }) => {
  const user = getRoleUser(req)
  if (!user) {
    const query: Where = { status: { equals: 'published' } }
    return query
  }

  if (user.role === 'super_admin' || user.role === 'redaktur') return true
  const scope = getEffectiveScope(user)
  if (user.role === 'admin' && scope === 'pc') return true

  const pacId = extractId(user.pac)
  const rantingId = extractId(user.ranting)

  if (user.role === 'admin' && scope === 'pac' && pacId) {
    const query: Where = {
      or: [
        { status: { equals: 'published' } },
        { pac: { equals: pacId } },
        { author: { equals: user.id } },
      ],
    }
    return query
  }

  if (user.role === 'admin' && scope === 'pr' && rantingId) {
    const query: Where = {
      or: [
        { status: { equals: 'published' } },
        { ranting: { equals: rantingId } },
        { author: { equals: user.id } },
      ],
    }
    return query
  }

  const query: Where = {
    or: [{ status: { equals: 'published' } }, { author: { equals: user.id } }],
  }
  return query
}

export const updatePostsAccess: Access = ({ req }) => {
  const user = getRoleUser(req)
  if (!user) return false
  if (user.role === 'super_admin' || user.role === 'redaktur') return true

  const scope = getEffectiveScope(user)
  if (user.role === 'admin' && scope === 'pc') return true

  const pacId = extractId(user.pac)
  const rantingId = extractId(user.ranting)

  // Admin PAC dapat mengedit & mempublish berita di kecamatannya sendiri (termasuk kiriman PR di bawahnya)
  if (user.role === 'admin' && scope === 'pac' && pacId) {
    const query: Where = { pac: { equals: pacId } }
    return query
  }

  // Admin PR dapat mengedit berita PR-nya selama belum dipublikasikan (kecuali punya custom permission publish)
  if (user.role === 'admin' && scope === 'pr' && rantingId) {
    if (user.customPermissions?.canPublishPosts) {
      const query: Where = { ranting: { equals: rantingId } }
      return query
    }
    const query: Where = {
      and: [
        { ranting: { equals: rantingId } },
        { status: { not_equals: 'published' } },
      ],
    }
    return query
  }

  // Kontributor hanya dapat mengedit tulisannya sendiri yang belum terbit
  const query: Where = {
    and: [
      { author: { equals: user.id } },
      { status: { not_equals: 'published' } },
    ],
  }
  return query
}

export const deletePostsAccess: Access = ({ req }) => {
  const user = getRoleUser(req)
  if (!user) return false
  if (user.role === 'super_admin' || user.role === 'redaktur') return true
  const scope = getEffectiveScope(user)
  if (user.role === 'admin' && scope === 'pc') return true

  const pacId = extractId(user.pac)
  if (user.role === 'admin' && scope === 'pac' && pacId) {
    const query: Where = { pac: { equals: pacId } }
    return query
  }

  return false
}

// ============================================================================
// PAC & Ranting — Isolasi Wilayah
// ============================================================================

export const updatePacAccess: Access = ({ req }) => {
  const user = getRoleUser(req)
  if (!user) return false
  if (user.role === 'super_admin') return true
  const scope = getEffectiveScope(user)
  if (user.role === 'admin' && scope === 'pc') return true

  const pacId = extractId(user.pac)
  if (user.role === 'admin' && scope === 'pac' && pacId) {
    const query: Where = { id: { equals: pacId } }
    return query
  }

  return false
}

export const createRantingAccess: Access = ({ req }) => {
  const user = getRoleUser(req)
  if (!user) return false
  if (user.role === 'super_admin') return true
  const scope = getEffectiveScope(user)
  if (user.role === 'admin' && (scope === 'pc' || scope === 'pac')) return true
  return false
}

export const updateRantingAccess: Access = ({ req }) => {
  const user = getRoleUser(req)
  if (!user) return false
  if (user.role === 'super_admin') return true
  const scope = getEffectiveScope(user)
  if (user.role === 'admin' && scope === 'pc') return true

  const pacId = extractId(user.pac)
  const rantingId = extractId(user.ranting)

  if (user.role === 'admin' && scope === 'pac' && pacId) {
    const query: Where = { pac: { equals: pacId } }
    return query
  }
  if (user.role === 'admin' && scope === 'pr' && rantingId) {
    const query: Where = { id: { equals: rantingId } }
    return query
  }

  return false
}

export const deleteRantingAccess: Access = ({ req }) => {
  const user = getRoleUser(req)
  if (!user) return false
  if (user.role === 'super_admin') return true
  const scope = getEffectiveScope(user)
  if (user.role === 'admin' && scope === 'pc') return true

  const pacId = extractId(user.pac)
  if (user.role === 'admin' && scope === 'pac' && pacId) {
    const query: Where = { pac: { equals: pacId } }
    return query
  }

  return false
}

// ============================================================================
// Events (Agenda & Kaderisasi) — Isolasi PC / PAC / PR
// ============================================================================

export const manageEventsAccess: Access = ({ req }) => {
  const user = getRoleUser(req)
  if (!user) return false
  if (user.role === 'super_admin' || user.role === 'redaktur') return true
  if (user.customPermissions?.canManageEventsGlobal) return true

  const scope = getEffectiveScope(user)
  if (user.role === 'admin' && scope === 'pc') return true

  const pacId = extractId(user.pac)
  const rantingId = extractId(user.ranting)

  if (user.role === 'admin' && scope === 'pac' && pacId) {
    const query: Where = { pac: { equals: pacId } }
    return query
  }
  if (user.role === 'admin' && scope === 'pr' && rantingId) {
    const query: Where = { ranting: { equals: rantingId } }
    return query
  }

  return false
}

// ============================================================================
// Users (Pengguna & Redaksi) — Hierarki Pengelolaan Akun
// ============================================================================

export const readUsersAccess: Access = ({ req }) => {
  const user = getRoleUser(req)
  if (!user) return false
  if (user.role === 'super_admin') return true

  const scope = getEffectiveScope(user)
  if (user.role === 'admin' && scope === 'pc') {
    const query: Where = { role: { not_equals: 'super_admin' } }
    return query
  }

  if (user.role === 'redaktur') return true

  const pacId = extractId(user.pac)
  const rantingId = extractId(user.ranting)

  if ((user.role === 'admin' && scope === 'pac' && pacId) || (user.customPermissions?.canManageUsersInScope && pacId && scope === 'pac')) {
    const query: Where = {
      or: [{ id: { equals: user.id } }, { pac: { equals: pacId } }],
    }
    return query
  }

  if (user.role === 'admin' && scope === 'pr' && rantingId) {
    const query: Where = {
      or: [{ id: { equals: user.id } }, { ranting: { equals: rantingId } }],
    }
    return query
  }

  const query: Where = { id: { equals: user.id } }
  return query
}

export const createUsersAccess: Access = ({ req }) => {
  const user = getRoleUser(req)
  if (!user) return false
  if (user.role === 'super_admin') return true
  if (user.role === 'admin') return true
  return Boolean(user.customPermissions?.canManageUsersInScope)
}

export const updateUsersAccess: Access = ({ req }) => {
  const user = getRoleUser(req)
  if (!user) return false
  if (user.role === 'super_admin') return true

  const scope = getEffectiveScope(user)
  if (user.role === 'admin' && scope === 'pc') {
    const query: Where = { role: { not_equals: 'super_admin' } }
    return query
  }

  const pacId = extractId(user.pac)
  const rantingId = extractId(user.ranting)

  if (user.role === 'admin' && scope === 'pac' && pacId) {
    const query: Where = {
      or: [
        { id: { equals: user.id } },
        {
          and: [
            { pac: { equals: pacId } },
            { role: { not_equals: 'super_admin' } },
            { role: { not_equals: 'redaktur' } },
            { scopeLevel: { not_equals: 'pc' } },
          ],
        },
      ],
    }
    return query
  }

  if (user.role === 'admin' && scope === 'pr' && rantingId) {
    const query: Where = {
      or: [
        { id: { equals: user.id } },
        {
          and: [
            { ranting: { equals: rantingId } },
            { role: { equals: 'kontributor' } },
          ],
        },
      ],
    }
    return query
  }

  const query: Where = { id: { equals: user.id } }
  return query
}

export const deleteUsersAccess: Access = ({ req }) => {
  const user = getRoleUser(req)
  if (!user) return false
  if (user.role === 'super_admin') return true

  const scope = getEffectiveScope(user)
  if (user.role === 'admin' && scope === 'pc') {
    const query: Where = { role: { not_equals: 'super_admin' } }
    return query
  }

  const pacId = extractId(user.pac)
  const rantingId = extractId(user.ranting)

  if (user.role === 'admin' && scope === 'pac' && pacId) {
    const query: Where = {
      and: [
        { pac: { equals: pacId } },
        { role: { not_equals: 'super_admin' } },
        { role: { not_equals: 'redaktur' } },
        { scopeLevel: { not_equals: 'pc' } },
        { id: { not_equals: user.id } },
      ],
    }
    return query
  }

  if (user.role === 'admin' && scope === 'pr' && rantingId) {
    const query: Where = {
      and: [
        { ranting: { equals: rantingId } },
        { role: { equals: 'kontributor' } },
        { id: { not_equals: user.id } },
      ],
    }
    return query
  }

  return false
}


// ============================================================================
// Internal Sensitive Data Guards (Kader, NIK, Phone, Arsip Dokumen)
// ============================================================================

export const canReadSensitiveField: FieldAccess = ({ req }) => {
  const user = getRoleUser(req)
  if (!user) return false
  if (user.role === 'super_admin') return true
  if (user.role === 'admin') return true
  return false
}

export const readKaderAccess: Access = ({ req }) => {
  const user = getRoleUser(req)
  if (!user) return false
  if (user.role === 'super_admin') return true
  const scope = getEffectiveScope(user)
  if (user.role === 'admin' && scope === 'pc') return true

  const pacId = extractId(user.pac)
  const rantingId = extractId(user.ranting)

  if (user.role === 'admin' && scope === 'pac' && pacId) {
    const query: Where = { pac: { equals: pacId } }
    return query
  }
  if (user.role === 'admin' && scope === 'pr' && rantingId) {
    const query: Where = { ranting: { equals: rantingId } }
    return query
  }
  return false
}

export const updateKaderAccess: Access = readKaderAccess

export const readOrgArchivesAccess: Access = readKaderAccess
