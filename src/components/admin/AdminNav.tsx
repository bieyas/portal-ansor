import React from 'react'
import type { ServerProps } from 'payload'
import { AdminNavClient } from './AdminNavClient'

export async function AdminNav(props: ServerProps) {
  const { payload, user, visibleEntities } = props
  const userObj = user as {
    role?: string
    scopeLevel?: string
    customPermissions?: {
      canUseSystemUpdate?: boolean
      canManageSiteSettings?: boolean
      canManageCategories?: boolean
      canManageDocuments?: boolean
      canManageOrgProfile?: boolean
      canManageEventsGlobal?: boolean
    } | null
  } | null
  const role = userObj?.role || 'kontributor'
  const isSimRole = role === 'super_admin' || role === 'admin'
  const cp = userObj?.customPermissions

  const canUpdateSystem = role === 'super_admin' || Boolean(cp?.canUseSystemUpdate)
  const canEditSiteSettings = role === 'super_admin' || Boolean(cp?.canManageSiteSettings)
  const canManageCategories =
    isSimRole || role === 'redaktur' || Boolean(cp?.canManageCategories)
  const canManageDocuments = isSimRole || Boolean(cp?.canManageDocuments)
  const canManageOrgProfile = isSimRole || Boolean(cp?.canManageOrgProfile)
  const canManageEvents =
    isSimRole || role === 'redaktur' || Boolean(cp?.canManageEventsGlobal)

  let pendingReviewCount = 0
  try {
    if (payload && user) {
      const res = await payload.count({
        collection: 'posts',
        where: { status: { equals: 'pending_review' } },
        overrideAccess: false,
        user,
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
      canManageCategories={canManageCategories}
      canManageDocuments={canManageDocuments}
      canManageOrgProfile={canManageOrgProfile}
      canManageEvents={canManageEvents}
      pendingReviewCount={pendingReviewCount}
      allowedCollections={allowedCollections}
      allowedGlobals={allowedGlobals}
    />
  )
}

export default AdminNav
