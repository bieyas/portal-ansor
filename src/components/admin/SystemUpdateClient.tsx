'use client'

import React, { useEffect, useRef, useState } from 'react'
import {
  RefreshCw,
  DownloadCloud,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  RotateCw,
  GitCommit,
  ShieldCheck,
} from 'lucide-react'

interface PendingCommit {
  hash: string
  subject: string
  date: string
}

interface UpdateStatus {
  hasUpdate: boolean
  behindCount: number
  currentCommit: string
  currentDate: string
  currentSubject: string
  remoteCommit: string
  pendingCommits: PendingCommit[]
}

interface JobState {
  status: 'idle' | 'running' | 'reloading' | 'completed' | 'failed'
  step: string
  fromCommit?: string
  toCommit?: string
  error?: string
}

type ModalStage = 'closed' | 'confirm' | 'running' | 'success' | 'error'

export function SystemUpdateClient() {
  const [status, setStatus] = useState<UpdateStatus | null>(null)
  const [loading, setLoading] = useState(true)
  const [checking, setChecking] = useState(false)
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const [modalStage, setModalStage] = useState<ModalStage>('closed')
  const [jobStep, setJobStep] = useState('Menyiapkan proses update...')
  const [jobLogs, setJobLogs] = useState('')
  const [jobError, setJobError] = useState<string | null>(null)
  const [newCommit, setNewCommit] = useState<string | null>(null)

  const logBoxRef = useRef<HTMLPreElement>(null)
  const pollRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const stopPolling = () => {
    if (pollRef.current) {
      clearInterval(pollRef.current)
      pollRef.current = null
    }
  }

  const fetchStatus = async (doFetch = true) => {
    setChecking(true)
    setErrorMsg(null)
    try {
      const res = await fetch(`/api/system-update/status?fetch=${doFetch ? '1' : '0'}`, {
        cache: 'no-store',
      })
      const data = await res.json()
      if (!res.ok) {
        setErrorMsg(data.error || 'Gagal memeriksa status pembaruan.')
      } else {
        setStatus(data as UpdateStatus)
      }
    } catch {
      setErrorMsg('Tidak dapat terhubung ke server untuk memeriksa update.')
    } finally {
      setLoading(false)
      setChecking(false)
    }
  }

  useEffect(() => {
    fetchStatus(true)
    return () => stopPolling()
  }, [])

  useEffect(() => {
    if (logBoxRef.current) {
      logBoxRef.current.scrollTop = logBoxRef.current.scrollHeight
    }
  }, [jobLogs])

  const startPollingJob = () => {
    stopPolling()
    pollRef.current = setInterval(async () => {
      try {
        const res = await fetch('/api/system-update/job', { cache: 'no-store' })
        if (!res.ok) return
        const data = (await res.json()) as {
          job: JobState
          logs: string
          currentCommit: string
        }

        if (data.logs) setJobLogs(data.logs)
        if (data.job?.step) setJobStep(data.job.step)

        if (data.job?.status === 'completed') {
          stopPolling()
          setNewCommit(data.job.toCommit || data.currentCommit)
          setModalStage('success')
        } else if (data.job?.status === 'failed') {
          stopPolling()
          setJobError(data.job.error || 'Terjadi kesalahan saat menjalankan update.')
          setModalStage('error')
        }
      } catch {
        // Saat PM2 sedang reload, koneksi mungkin terputus 1-3 detik — tetap lanjut polling
        setJobStep('4/4 Server sedang reload (PM2)... Menunggu server kembali online...')
      }
    }, 1500)
  }

  const handleStartUpdate = async () => {
    setModalStage('running')
    setJobStep('Memulai proses update di server...')
    setJobLogs('Menghubungi server untuk memulai update...\n')
    setJobError(null)

    try {
      const res = await fetch('/api/system-update/run', { method: 'POST' })
      const data = await res.json()
      if (!res.ok) {
        setJobError(data.error || 'Gagal memulai proses update.')
        setModalStage('error')
        return
      }
      startPollingJob()
    } catch {
      setJobError('Gagal mengirim perintah update ke server.')
      setModalStage('error')
    }
  }

  return (
    <div className="ansor-update-page">
      {/* Header Banner */}
      <div className="ansor-dash-hero">
        <div>
          <span className="ansor-dash-badge">
            <ShieldCheck size={13} /> Khusus Super Admin
          </span>
          <h2>Pembaruan Sistem Mandiri (GitHub Auto-Update)</h2>
          <p>
            Kelola pembaruan kode portal PC GP Ansor Jombang langsung dari repository GitHub{' '}
            <code>origin/main</code> tanpa perlu SSH manual.
          </p>
        </div>
        <div className="ansor-dash-actions">
          <button
            type="button"
            onClick={() => fetchStatus(true)}
            disabled={checking}
            className="ansor-btn-ghost"
            style={{ cursor: 'pointer' }}
          >
            <RefreshCw size={15} />
            {checking ? 'Memeriksa...' : 'Cek Update Sekarang'}
          </button>
        </div>
      </div>

      {errorMsg && (
        <div
          className="ansor-update-card"
          style={{ borderColor: '#fecaca', background: '#fef2f2', color: '#991b1b' }}
        >
          <strong>Gagal Memeriksa Status:</strong> {errorMsg}
        </div>
      )}

      {/* Ringkasan Versi */}
      <div className="ansor-update-card">
        {loading ? (
          <div style={{ color: '#64748b', fontSize: '0.9rem' }}>
            Memeriksa versi lokal &amp; repository GitHub...
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '1rem',
              }}
            >
              <div>
                <div
                  style={{
                    fontSize: '0.75rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    color: '#64748b',
                  }}
                >
                  Status Versi Saat Ini
                </div>
                <div
                  style={{
                    marginTop: 6,
                    display: 'flex',
                    alignItems: 'center',
                    gap: 10,
                    flexWrap: 'wrap',
                  }}
                >
                  {status?.hasUpdate ? (
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        padding: '5px 12px',
                        borderRadius: 999,
                        background: '#fef3c7',
                        color: '#92400e',
                        fontWeight: 800,
                        fontSize: '0.82rem',
                      }}
                    >
                      <AlertTriangle size={15} />
                      Tersedia {status.behindCount} Update Baru ({status.currentCommit} →{' '}
                      {status.remoteCommit})
                    </span>
                  ) : (
                    <span
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 6,
                        padding: '5px 12px',
                        borderRadius: 999,
                        background: '#dcfce7',
                        color: '#166534',
                        fontWeight: 800,
                        fontSize: '0.82rem',
                      }}
                    >
                      <CheckCircle2 size={15} />
                      Sistem Sudah Versi Terbaru ({status?.currentCommit})
                    </span>
                  )}
                </div>
                <div style={{ marginTop: 8, fontSize: '0.82rem', color: '#475569' }}>
                  Commit aktif: <strong>{status?.currentCommit}</strong> —{' '}
                  {status?.currentSubject} ({status?.currentDate})
                </div>
              </div>

              <button
                type="button"
                onClick={() => setModalStage('confirm')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '0.75rem 1.3rem',
                  borderRadius: 10,
                  border: 'none',
                  background: status?.hasUpdate ? '#0f5c38' : '#334155',
                  color: '#ffffff',
                  fontWeight: 700,
                  fontSize: '0.88rem',
                  cursor: 'pointer',
                }}
              >
                <DownloadCloud size={17} />
                {status?.hasUpdate ? 'Update Sistem Sekarang' : 'Jalankan Update / Rebuild'}
              </button>
            </div>

            {/* Daftar Perubahan (Changelog) */}
            {status?.pendingCommits && status.pendingCommits.length > 0 && (
              <div
                style={{
                  borderTop: '1px solid #e2e8f0',
                  paddingTop: '1rem',
                }}
              >
                <div
                  style={{
                    fontSize: '0.8rem',
                    fontWeight: 700,
                    color: '#083b24',
                    marginBottom: '0.65rem',
                  }}
                >
                  Daftar Perubahan Baru di GitHub (origin/main):
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                  {status.pendingCommits.map((c) => (
                    <div
                      key={c.hash}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.75rem',
                        padding: '0.65rem 0.85rem',
                        borderRadius: 10,
                        background: '#f8faf9',
                        border: '1px solid #e2e8f0',
                        fontSize: '0.82rem',
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                        <GitCommit size={15} color="#0f5c38" />
                        <code
                          style={{
                            background: '#ecfdf5',
                            color: '#083b24',
                            padding: '2px 6px',
                            borderRadius: 5,
                            fontWeight: 700,
                          }}
                        >
                          {c.hash}
                        </code>
                        <span style={{ color: '#0f172a', fontWeight: 600 }}>{c.subject}</span>
                      </div>
                      <span style={{ fontSize: '0.72rem', color: '#64748b', whiteSpace: 'nowrap' }}>
                        {c.date.slice(0, 16)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>

      {/* MODAL KONFIRMASI & PROSES UPDATE */}
      {modalStage !== 'closed' && (
        <div className="ansor-modal-backdrop" role="dialog" aria-modal="true">
          <div className="ansor-modal-box">
            <div className="ansor-modal-header">
              <strong style={{ fontSize: '0.98rem' }}>
                {modalStage === 'confirm' && 'Konfirmasi Pembaruan Sistem'}
                {modalStage === 'running' && 'Proses Update Sedang Berjalan...'}
                {modalStage === 'success' && 'Update Sistem Berhasil!'}
                {modalStage === 'error' && 'Update Sistem Gagal'}
              </strong>
              {modalStage !== 'running' && (
                <button
                  type="button"
                  onClick={() => setModalStage('closed')}
                  style={{
                    background: 'transparent',
                    border: 'none',
                    color: '#d1fae5',
                    fontSize: '1.2rem',
                    cursor: 'pointer',
                  }}
                  aria-label="Tutup modal"
                >
                  ×
                </button>
              )}
            </div>

            <div className="ansor-modal-body">
              {modalStage === 'confirm' && (
                <>
                  <p style={{ margin: 0, fontSize: '0.88rem', color: '#334155', lineHeight: 1.6 }}>
                    Anda akan memperbarui portal <strong>PC GP Ansor Kabupaten Jombang</strong> ke
                    versi terbaru dari GitHub (<code>origin/main</code>). Sistem akan otomatis
                    menjalankan tahapan berikut:
                  </p>
                  <ol
                    style={{
                      margin: 0,
                      paddingLeft: '1.25rem',
                      fontSize: '0.84rem',
                      color: '#0f172a',
                      lineHeight: 1.75,
                    }}
                  >
                    <li>
                      Menarik kode terbaru (<code>git pull origin main</code>)
                    </li>
                    <li>
                      Memperbarui dependensi (<code>pnpm install</code>)
                    </li>
                    <li>
                      Membangun ulang aplikasi produksi (<code>pnpm build</code>)
                    </li>
                    <li>
                      Memuat ulang server PM2 (<code>pm2 reload ansor-portal</code>)
                    </li>
                  </ol>
                  <div
                    style={{
                      padding: '0.75rem 1rem',
                      borderRadius: 10,
                      background: '#fffbeb',
                      border: '1px solid #fde68a',
                      fontSize: '0.8rem',
                      color: '#92400e',
                    }}
                  >
                    Proses memakan waktu sekitar 1–2 menit. Jangan tutup jendela browser selama
                    proses berlangsung.
                  </div>
                </>
              )}

              {modalStage === 'running' && (
                <>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '0.8rem 1rem',
                      borderRadius: 10,
                      background: '#ecfdf5',
                      border: '1px solid #a7f3d0',
                      color: '#083b24',
                      fontWeight: 700,
                      fontSize: '0.85rem',
                    }}
                  >
                    <RotateCw size={18} className="animate-spin" />
                    <span>{jobStep}</span>
                  </div>
                  <pre ref={logBoxRef} className="ansor-terminal-log">
                    {jobLogs || 'Menunggu output log dari server...'}
                  </pre>
                </>
              )}

              {modalStage === 'success' && (
                <>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '0.9rem 1rem',
                      borderRadius: 10,
                      background: '#dcfce7',
                      border: '1px solid #86efac',
                      color: '#166534',
                      fontWeight: 700,
                      fontSize: '0.9rem',
                    }}
                  >
                    <CheckCircle2 size={20} />
                    <span>
                      Update berhasil! Versi aktif sekarang: <code>{newCommit || 'terbaru'}</code>.
                    </span>
                  </div>
                  <pre ref={logBoxRef} className="ansor-terminal-log">
                    {jobLogs}
                  </pre>
                </>
              )}

              {modalStage === 'error' && (
                <>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 10,
                      padding: '0.9rem 1rem',
                      borderRadius: 10,
                      background: '#fef2f2',
                      border: '1px solid #fecaca',
                      color: '#991b1b',
                      fontWeight: 700,
                      fontSize: '0.86rem',
                    }}
                  >
                    <XCircle size={20} />
                    <span>{jobError || 'Update gagal dijalankan.'}</span>
                  </div>
                  <pre ref={logBoxRef} className="ansor-terminal-log">
                    {jobLogs}
                  </pre>
                </>
              )}
            </div>

            <div className="ansor-modal-footer">
              {modalStage === 'confirm' && (
                <>
                  <button
                    type="button"
                    onClick={() => setModalStage('closed')}
                    style={{
                      padding: '0.6rem 1.1rem',
                      borderRadius: 8,
                      border: '1px solid #cbd5e1',
                      background: '#ffffff',
                      color: '#334155',
                      fontWeight: 600,
                      fontSize: '0.84rem',
                      cursor: 'pointer',
                    }}
                  >
                    Batal
                  </button>
                  <button
                    type="button"
                    onClick={handleStartUpdate}
                    style={{
                      padding: '0.6rem 1.25rem',
                      borderRadius: 8,
                      border: 'none',
                      background: '#0f5c38',
                      color: '#ffffff',
                      fontWeight: 700,
                      fontSize: '0.84rem',
                      cursor: 'pointer',
                    }}
                  >
                    Mulai Update
                  </button>
                </>
              )}

              {modalStage === 'running' && (
                <span style={{ fontSize: '0.78rem', color: '#64748b' }}>
                  Mohon tunggu hingga seluruh tahapan selesai...
                </span>
              )}

              {modalStage === 'success' && (
                <button
                  type="button"
                  onClick={() => window.location.reload()}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 8,
                    padding: '0.65rem 1.35rem',
                    borderRadius: 8,
                    border: 'none',
                    background: '#0f5c38',
                    color: '#ffffff',
                    fontWeight: 700,
                    fontSize: '0.88rem',
                    cursor: 'pointer',
                  }}
                >
                  <RefreshCw size={16} />
                  Reload Halaman
                </button>
              )}

              {modalStage === 'error' && (
                <button
                  type="button"
                  onClick={() => setModalStage('closed')}
                  style={{
                    padding: '0.6rem 1.2rem',
                    borderRadius: 8,
                    border: '1px solid #cbd5e1',
                    background: '#ffffff',
                    color: '#334155',
                    fontWeight: 600,
                    fontSize: '0.84rem',
                    cursor: 'pointer',
                  }}
                >
                  Tutup
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default SystemUpdateClient
