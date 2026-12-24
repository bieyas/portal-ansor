import React from 'react'
import type { ServerProps } from 'payload'
import { AdminNavClient } from './AdminNavClient'

export async function AdminNav(props: ServerProps) {
  const { payload, user, visibleEntities } = props
  const userObj = user as {
    role?: string
    scopeLevel?: string
    customPermissions?: { canUseSystemUpdate?: boolean; canManageSiteSettings?: boolean } | null
  } | null
  const role = userObj?.role || 'kontributor'
  const canUpdateSystem =
    role === 'super_admin' || Boolean(userObj?.customPermissions?.canUseSystemUpdate)
  const canEditSiteSettings =
    role === 'super_admin' || Boolean(userObj?.customPermissions?.canManageSiteSettings)

  let pendingReviewCount = 0
  try {
    if (payload) {
      const res = await payload.count({
        collection: 'posts',
        where: { status: { equals: 'pending_review' } },
      })
      pendingReviewCount = res.totalDocs
    }
  } catch {
    pendingReviewCount = 0
  }

  const allowedCollections = visibleEntities?.collections
    ? Array.from(visibleEntities.collections)
    : [
        'posts',
        'categories',
        'tags',
        'media',
        'pac',
        'ranting',
        'kader',
        'org-archives',
        'events',
        'documents',
        'users',
      ]

  const allowedGlobals = visibleEntities?.globals
    ? Array.from(visibleEntities.globals)
    : ['site-settings', 'organization-profile']

  return (
    <AdminNavClient
      role={role}
      canUpdateSystem={canUpdateSystem}
      canEditSiteSettings={canEditSiteSettings}
      pendingReviewCount={pendingReviewCount}
      allowedCollections={allowedCollections}
      allowedGlobals={allowedGlobals}
    />
  )
}

export default AdminNav
