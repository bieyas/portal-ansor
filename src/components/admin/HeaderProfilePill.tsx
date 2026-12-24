'use client'

import React from 'react'
import Link from 'next/link'
import { useAuth } from '@payloadcms/ui'

const ROLE_SHORT: Record<string, string> = {
  super_admin: 'Super Admin',
  editor: 'Redaktur PC',
  contributor_pac: 'Kontributor PAC',
}

export function HeaderProfilePill() {
  const { user } = useAuth()
  if (!user) return null

  const u = user as { id?: string | number; fullName?: string; email?: string; role?: string }
  const displayName = u.fullName || u.email || 'Pengurus'
  const initial = displayName.trim().charAt(0).toUpperCase()
  const roleLabel = ROLE_SHORT[u.role || ''] || 'Redaksi'

  return (
    <Link href="/admin/account" className="ansor-profile-pill" title="Pengaturan Akun Saya">
      <span className="ansor-profile-pill__avatar">{initial}</span>
      <span className="ansor-profile-pill__info">
        <span className="ansor-profile-pill__name">{displayName}</span>
        <span className="ansor-profile-pill__role">{roleLabel}</span>
      </span>
    </Link>
  )
}

export default HeaderProfilePill
