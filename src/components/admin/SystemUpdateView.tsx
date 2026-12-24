import React from 'react'
import { DefaultTemplate } from '@payloadcms/next/templates'
import { Gutter } from '@payloadcms/ui'
import type { AdminViewServerProps } from 'payload'
import { SystemUpdateClient } from './SystemUpdateClient'

export function SystemUpdateView({
  initPageResult,
  params,
  searchParams,
}: AdminViewServerProps) {
  const user = initPageResult.req.user as {
    role?: string
    customPermissions?: { canUseSystemUpdate?: boolean } | null
  } | null
  const isSuperAdmin =
    user?.role === 'super_admin' || Boolean(user?.customPermissions?.canUseSystemUpdate)

  return (
    <DefaultTemplate
      i18n={initPageResult.req.i18n}
      locale={initPageResult.locale}
      params={params}
      payload={initPageResult.req.payload}
      permissions={initPageResult.permissions}
      searchParams={searchParams}
      user={initPageResult.req.user || undefined}
      visibleEntities={initPageResult.visibleEntities}
    >
      <Gutter>
        {isSuperAdmin ? (
          <SystemUpdateClient />
        ) : (
          <div className="ansor-update-page">
            <div className="ansor-update-card">
              <h2 style={{ margin: '0 0 0.5rem', color: '#991b1b' }}>Akses Ditolak</h2>
              <p style={{ margin: 0, color: '#475569', fontSize: '0.9rem' }}>
                Halaman Update Sistem hanya dapat diakses oleh akun dengan peran{' '}
                <strong>Super Admin</strong>.
              </p>
            </div>
          </div>
        )}
      </Gutter>
    </DefaultTemplate>
  )
}

export default SystemUpdateView
