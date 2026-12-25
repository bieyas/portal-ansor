import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@payload-config'
import { extractId, getEffectiveScope, getRoleDisplayLabel, type RoleUser } from '@/access/roles'

export interface RedaksiSessionUser {
  id: string | number
  email: string
  fullName: string
  role: string
  scopeLevel: string
  roleLabel: string
  pacId: string | number | null
  pacName: string | null
  rantingId: string | number | null
  rantingName: string | null
  canAccessSimAdmin: boolean
  canPublish: boolean
  canSetHeadline: boolean
  canManageEvents: boolean
}

export async function getRedaksiUser(): Promise<RedaksiSessionUser | null> {
  const hdrs = await headers()
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers: hdrs })
  if (!user) return null

  const u = user as unknown as RoleUser & {
    email?: string
    fullName?: string
  }

  const scope = getEffectiveScope(u)
  const pacId = extractId(u.pac)
  const rantingId = extractId(u.ranting)

  let pacName: string | null = null
  let rantingName: string | null = null

  if (typeof u.pac === 'object' && u.pac && 'name' in u.pac) {
    pacName = String((u.pac as { name?: string }).name || '') || null
  } else if (pacId) {
    try {
      const pDoc = await payload.findByID({ collection: 'pac', id: pacId, depth: 0 })
      pacName = pDoc?.name || null
    } catch {
      pacName = null
    }
  }

  if (typeof u.ranting === 'object' && u.ranting && 'name' in u.ranting) {
    rantingName = String((u.ranting as { name?: string }).name || '') || null
  } else if (rantingId) {
    try {
      const rDoc = await payload.findByID({ collection: 'ranting', id: rantingId, depth: 0 })
      rantingName = rDoc?.name || null
    } catch {
      rantingName = null
    }
  }

  const canAccessSimAdmin = u.role === 'super_admin' || u.role === 'admin'
  const canPublish =
    u.role === 'super_admin' ||
    u.role === 'redaktur' ||
    (u.role === 'admin' && (scope === 'pc' || scope === 'pac')) ||
    Boolean(u.customPermissions?.canPublishPosts)
  const canSetHeadline =
    u.role === 'super_admin' ||
    u.role === 'redaktur' ||
    (u.role === 'admin' && scope === 'pc') ||
    Boolean(u.customPermissions?.canSetHeadline)
  const canManageEvents =
    u.role === 'super_admin' ||
    u.role === 'redaktur' ||
    u.role === 'admin' ||
    Boolean(u.customPermissions?.canManageEventsGlobal)

  return {
    id: u.id,
    email: u.email || '',
    fullName: u.fullName || u.email || 'Pengurus',
    role: String(u.role || 'kontributor'),
    scopeLevel: scope,
    roleLabel: getRoleDisplayLabel({ role: String(u.role || ''), scopeLevel: scope }),
    pacId,
    pacName,
    rantingId,
    rantingName,
    canAccessSimAdmin,
    canPublish,
    canSetHeadline,
    canManageEvents,
  }
}

export async function requireRedaksiUser(): Promise<RedaksiSessionUser> {
  const user = await getRedaksiUser()
  if (!user) {
    redirect('/redaksi/login')
  }
  return user
}
