import React from 'react'
import Link from 'next/link'
import type { AdminViewServerProps } from 'payload'

const ROLE_LABELS: Record<string, string> = {
  super_admin: 'Super Admin (Tim IT PC)',
  editor: 'Redaktur / Editor PC',
  contributor_pac: 'Kontributor PAC',
}

export async function BeforeDashboard(props: AdminViewServerProps) {
  const { payload, user } = props
  const userObj = user as { fullName?: string; email?: string; role?: string } | null
  const role = userObj?.role || 'contributor_pac'

  let publishedCount = 0
  let pendingCount = 0
  let pacCount = 21
  let rantingCount = 306
  let eventsCount = 0

  try {
    const [pubRes, pendRes, pacRes, rantingRes, evRes] = await Promise.all([
      payload.count({ collection: 'posts', where: { status: { equals: 'published' } } }),
      payload.count({ collection: 'posts', where: { status: { equals: 'pending_review' } } }),
      payload.count({ collection: 'pac' }),
      payload.count({ collection: 'ranting' }),
      payload.count({ collection: 'events' }),
    ])
    publishedCount = pubRes.totalDocs
    pendingCount = pendRes.totalDocs
    pacCount = pacRes.totalDocs
    rantingCount = rantingRes.totalDocs
    eventsCount = evRes.totalDocs
  } catch {
    // Tetap tampil aman meski count gagal
  }

  return (
    <div className="ansor-dash-wrapper">
      {/* Banner Sambutan */}
      <div className="ansor-dash-hero">
        <div>
          <span className="ansor-dash-badge">{ROLE_LABELS[role] || role}</span>
          <h2>Assalamu&apos;alaikum, {userObj?.fullName || userObj?.email || 'Sahabat'}</h2>
          <p>
            Selamat datang di Dashboard Redaksi &amp; Manajemen Organisasi PC GP Ansor Kabupaten
            Jombang.
          </p>
        </div>
        <div className="ansor-dash-actions">
          <Link href="/admin/collections/posts/create" className="ansor-btn-gold">
            + Tulis Berita Baru
          </Link>
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="ansor-btn-ghost"
          >
            Lihat Website Publik ↗
          </a>
        </div>
      </div>

      {/* 4 Kartu Statistik Live */}
      <div className="ansor-kpi-grid">
        <Link href="/admin/collections/posts" className="ansor-kpi-card">
          <span className="ansor-kpi-label">Berita &amp; Khazanah Terbit</span>
          <span className="ansor-kpi-value">{publishedCount}</span>
          <span className="ansor-kpi-sub">Artikel tayang di ansorjombang.org</span>
        </Link>

        <Link
          href="/admin/collections/posts?where[status][equals]=pending_review"
          className={`ansor-kpi-card ${pendingCount > 0 ? 'ansor-kpi-card--amber' : ''}`}
        >
          <span className="ansor-kpi-label">Menunggu Review Redaksi</span>
          <span className="ansor-kpi-value">{pendingCount}</span>
          <span className="ansor-kpi-sub">
            {pendingCount > 0
              ? 'Klik untuk kurasi kiriman kontributor PAC'
              : 'Semua kiriman sudah dikurasi'}
          </span>
        </Link>

        <Link href="/admin/collections/pac" className="ansor-kpi-card">
          <span className="ansor-kpi-label">Struktur Wilayah Jombang</span>
          <span className="ansor-kpi-value">
            {pacCount} PAC · {rantingCount}
          </span>
          <span className="ansor-kpi-sub">Kecamatan &amp; Pimpinan Ranting terdata</span>
        </Link>

        <Link href="/admin/collections/events" className="ansor-kpi-card">
          <span className="ansor-kpi-label">Agenda Kaderisasi</span>
          <span className="ansor-kpi-value">{eventsCount}</span>
          <span className="ansor-kpi-sub">Jadwal PKD, PKL, Diklatsar &amp; MDSRA</span>
        </Link>
      </div>

      {/* Pintasan Cepat */}
      <div className="ansor-quick-bar">
        <Link href="/admin/collections/posts/create" className="ansor-quick-chip">
          ✍️ Tulis Berita / Khutbah
        </Link>
        <Link href="/admin/collections/events/create" className="ansor-quick-chip">
          📅 Tambah Agenda Kaderisasi
        </Link>
        <Link href="/admin/collections/documents/create" className="ansor-quick-chip">
          📄 Unggah Dokumen AD/ART &amp; PO
        </Link>
        <Link href="/admin/collections/pac" className="ansor-quick-chip">
          🏛️ Kelola 21 PAC Kecamatan
        </Link>
        {role === 'super_admin' && (
          <Link href="/admin/system-update" className="ansor-quick-chip">
            🔄 Update Sistem (GitHub)
          </Link>
        )}
      </div>
    </div>
  )
}

export default BeforeDashboard
