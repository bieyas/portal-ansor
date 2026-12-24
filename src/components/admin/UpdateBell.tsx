'use client'

import React, { useEffect, useRef, useState } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '@payloadcms/ui'
import { Bell, RefreshCw, ArrowUpRight, CheckCircle2 } from 'lucide-react'

interface UpdateStatusResponse {
  hasUpdate: boolean
  behindCount: number
  currentCommit: string
  remoteCommit: string
  pendingCommits: Array<{ hash: string; subject: string; date: string }>
}

export function UpdateBell() {
  const { user } = useAuth()
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [status, setStatus] = useState<UpdateStatusResponse | null>(null)
  const [checking, setChecking] = useState(false)
  const wrapRef = useRef<HTMLDivElement>(null)

  const u = user as {
    role?: string
    customPermissions?: { canUseSystemUpdate?: boolean } | null
  } | null
  const isSuperAdmin =
    u?.role === 'super_admin' || Boolean(u?.customPermissions?.canUseSystemUpdate)

  const fetchStatus = async (doFetch = true) => {
    setChecking(true)
    try {
      const res = await fetch(`/api/system-update/status?fetch=${doFetch ? '1' : '0'}`, {
        cache: 'no-store',
      })
      if (res.ok) {
        const data = (await res.json()) as UpdateStatusResponse
        setStatus(data)
      }
    } catch {
      // Abaikan jika gagal sementara
    } finally {
      setChecking(false)
    }
  }

  useEffect(() => {
    if (!isSuperAdmin) return
    fetchStatus(true)
    const timer = setInterval(() => fetchStatus(true), 5 * 60 * 1000)
    return () => clearInterval(timer)
  }, [isSuperAdmin])

  useEffect(() => {
    const onClickOutside = (e: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    document.addEventListener('mousedown', onClickOutside)
    return () => document.removeEventListener('mousedown', onClickOutside)
  }, [])

  if (!isSuperAdmin) return null

  const hasUpdate = Boolean(status?.hasUpdate)
  const behindCount = status?.behindCount || 0

  const goToUpdatePage = () => {
    setOpen(false)
    router.push('/admin/system-update')
  }

  return (
    <div ref={wrapRef} className="ansor-bell-wrap">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="ansor-bell-btn"
        aria-label="Notifikasi Update Sistem"
        title={hasUpdate ? `Tersedia ${behindCount} pembaruan sistem` : 'Status Update Sistem'}
      >
        <Bell size={18} />
        {hasUpdate && <span className="ansor-bell-dot">{behindCount}</span>}
      </button>

      {open && (
        <div className="ansor-bell-popover">
          <div className="ansor-bell-header">
            <span>Notifikasi Sistem</span>
            <button
              type="button"
              onClick={() => fetchStatus(true)}
              disabled={checking}
              style={{
                background: 'rgba(255,255,255,0.14)',
                border: 'none',
                color: '#fff',
                borderRadius: 6,
                padding: '3px 8px',
                fontSize: '0.72rem',
                cursor: 'pointer',
                display: 'inline-flex',
                alignItems: 'center',
                gap: 4,
              }}
            >
              <RefreshCw size={12} />
              {checking ? 'Cek...' : 'Cek Ulang'}
            </button>
          </div>

          <div className="ansor-bell-body">
            {hasUpdate ? (
              <button
                type="button"
                onClick={goToUpdatePage}
                className="ansor-bell-notif-item"
              >
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    marginBottom: 4,
                  }}
                >
                  <strong style={{ fontSize: '0.82rem', color: '#92400e' }}>
                    Update Baru Tersedia ({behindCount} commit)
                  </strong>
                  <ArrowUpRight size={15} color="#92400e" />
                </div>
                <div style={{ fontSize: '0.76rem', color: '#475569', lineHeight: 1.45 }}>
                  {status?.pendingCommits?.[0]?.subject ||
                    'Pembaruan kode tersedia di branch main GitHub.'}
                </div>
                <div
                  style={{
                    marginTop: 8,
                    fontSize: '0.73rem',
                    fontWeight: 700,
                    color: '#0f5c38',
                  }}
                >
                  Klik untuk membuka Halaman Update Sistem →
                </div>
              </button>
            ) : (
              <div style={{ textAlign: 'center', padding: '0.5rem 0' }}>
                <CheckCircle2
                  size={28}
                  color="#15803d"
                  style={{ margin: '0 auto 6px', display: 'block' }}
                />
                <div style={{ fontSize: '0.84rem', fontWeight: 700, color: '#083b24' }}>
                  Sistem Sudah Versi Terbaru
                </div>
                <div style={{ fontSize: '0.74rem', color: '#64748b', marginTop: 2 }}>
                  Commit aktif: <code>{status?.currentCommit || '-'}</code>
                </div>
                <button
                  type="button"
                  onClick={goToUpdatePage}
                  style={{
                    marginTop: 10,
                    width: '100%',
                    padding: '7px 10px',
                    borderRadius: 8,
                    border: '1px solid #cbd5e1',
                    background: '#f8faf9',
                    color: '#083b24',
                    fontSize: '0.76rem',
                    fontWeight: 700,
                    cursor: 'pointer',
                  }}
                >
                  Buka Halaman Update Sistem →
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default UpdateBell
