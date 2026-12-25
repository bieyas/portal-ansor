import React from 'react'
import Link from 'next/link'
import type { AdminViewServerProps } from 'payload'
import {
  PenLine,
  ExternalLink,
  Newspaper,
  Clock,
  MapPin,
  CalendarDays,
  FileUp,
  Building2,
  RefreshCw,
  ArrowUpRight,
  Sparkles,
} from 'lucide-react'

import { getRoleDisplayLabel } from '@/access/roles'

interface RecentPostRow {
  id: string | number
  title: string
  status: string
  categoryName: string
  updatedAt: string
}

function formatShortDate(iso: string): string {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      timeZone: 'Asia/Jakarta',
    }).format(new Date(iso))
  } catch {
    return ''
  }
}

export async function BeforeDashboard(props: AdminViewServerProps) {
  const { payload, user } = props
  const userObj = user as {
    fullName?: string
    email?: string
    role?: string
    scopeLevel?: string
    customPermissions?: { canUseSystemUpdate?: boolean } | null
  } | null
  const role = userObj?.role || 'kontributor'
  const roleBadgeText = getRoleDisplayLabel(userObj || {})
  const canUpdateSystem =
    role === 'super_admin' || Boolean(userObj?.customPermissions?.canUseSystemUpdate)
  const STATUS_META: Record<string, { label: string; className: string }> = {
    published: { label: 'Terbit', className: 'ansor-status-pill--published' },
    pending_review: { label: 'Menunggu Review', className: 'ansor-status-pill--pending' },
    draft: { label: 'Draft', className: 'ansor-status-pill--draft' },
  }

  let publishedCount = 0
  let pendingCount = 0
  let pacCount = 21
  let rantingCount = 306
  let eventsCount = 0
  let recentPosts: RecentPostRow[] = []

  try {
    const authOpts = { overrideAccess: false as const, user: user || undefined }
    const [pubRes, pendRes, pacRes, rantingRes, evRes, recentRes] = await Promise.all([
      payload.count({
        collection: 'posts',
        where: { status: { equals: 'published' } },
        ...authOpts,
      }),
      payload.count({
        collection: 'posts',
        where: { status: { equals: 'pending_review' } },
        ...authOpts,
      }),
      payload.count({ collection: 'pac', ...authOpts }),
      payload.count({ collection: 'ranting', ...authOpts }),
      payload.count({ collection: 'events', ...authOpts }),
      payload.find({
        collection: 'posts',
        sort: '-updatedAt',
        limit: 5,
        depth: 1,
        ...authOpts,
      }),
    ])
    publishedCount = pubRes.totalDocs
    pendingCount = pendRes.totalDocs
    pacCount = pacRes.totalDocs
    rantingCount = rantingRes.totalDocs
    eventsCount = evRes.totalDocs
    recentPosts = recentRes.docs.map((doc) => {
      const cat =
        doc.category && typeof doc.category === 'object'
          ? (doc.category as { name?: string }).name || 'Umum'
          : 'Umum'
      return {
        id: doc.id,
        title: doc.title,
        status: doc.status || 'draft',
        categoryName: cat,
        updatedAt: doc.updatedAt,
      }
    })
  } catch {
    // Tetap tampil aman meski query gagal
  }

  return (
    <div className="ansor-dash-wrapper">
      {/* Banner Sambutan Editorial */}
      <div className="ansor-dash-hero">
        <div className="ansor-dash-hero__content">
          <span className="ansor-dash-badge">
            <Sparkles size={12} />
            {roleBadgeText}
          </span>
          <h2>Assalamu&apos;alaikum, {userObj?.fullName || userObj?.email || 'Sahabat'}</h2>
          <p>
            Pusat kendali redaksi berita, khazanah Aswaja, khutbah Jumat, dan basis data organisasi
            PC GP Ansor Kabupaten Jombang.
          </p>
        </div>
        <div className="ansor-dash-actions">
          <Link href="/admin/collections/posts/create" className="ansor-btn-gold">
            <PenLine size={15} />
            <span>Tulis Berita Baru</span>
          </Link>
          <a href="/" target="_blank" rel="noopener noreferrer" className="ansor-btn-ghost">
            <span>Portal Publik</span>
            <ExternalLink size={14} />
          </a>
        </div>
      </div>

      {/* 4 Kartu Statistik Live */}
      <div className="ansor-kpi-grid">
        <Link href="/admin/collections/posts" className="ansor-kpi-card">
          <div className="ansor-kpi-card__top">
            <span className="ansor-kpi-label">Berita &amp; Khazanah</span>
            <span className="ansor-kpi-icon ansor-kpi-icon--emerald">
              <Newspaper size={17} />
            </span>
          </div>
          <span className="ansor-kpi-value">{publishedCount}</span>
          <span className="ansor-kpi-sub">Artikel telah terbit di portal</span>
        </Link>

        <Link
          href="/admin/collections/posts?where[status][equals]=pending_review"
          className={`ansor-kpi-card ${pendingCount > 0 ? 'ansor-kpi-card--amber' : ''}`}
        >
          <div className="ansor-kpi-card__top">
            <span className="ansor-kpi-label">Antrean Kurasi</span>
            <span className="ansor-kpi-icon ansor-kpi-icon--amber">
              <Clock size={17} />
            </span>
          </div>
          <span className="ansor-kpi-value">{pendingCount}</span>
          <span className="ansor-kpi-sub">
            {pendingCount > 0
              ? 'Kiriman kontributor menunggu review'
              : 'Seluruh naskah telah terkurasi'}
          </span>
        </Link>

        <Link href="/admin/collections/pac" className="ansor-kpi-card">
          <div className="ansor-kpi-card__top">
            <span className="ansor-kpi-label">Jaringan Wilayah</span>
            <span className="ansor-kpi-icon ansor-kpi-icon--forest">
              <MapPin size={17} />
            </span>
          </div>
          <span className="ansor-kpi-value">
            {pacCount} <small>PAC</small> · {rantingCount}
          </span>
          <span className="ansor-kpi-sub">Kecamatan &amp; Pimpinan Ranting aktif</span>
        </Link>

        <Link href="/admin/collections/events" className="ansor-kpi-card">
          <div className="ansor-kpi-card__top">
            <span className="ansor-kpi-label">Agenda Kaderisasi</span>
            <span className="ansor-kpi-icon ansor-kpi-icon--gold">
              <CalendarDays size={17} />
            </span>
          </div>
          <span className="ansor-kpi-value">{eventsCount}</span>
          <span className="ansor-kpi-sub">Jadwal PKD, PKL, Diklatsar &amp; MDSRA</span>
        </Link>
      </div>

      {/* Baris Pintasan Cepat Berikon Vektor */}
      <div className="ansor-quick-bar">
        <Link href="/admin/collections/posts/create" className="ansor-quick-chip">
          <PenLine size={14} />
          <span>Tulis Berita / Khutbah</span>
        </Link>
        <Link href="/admin/collections/events/create" className="ansor-quick-chip">
          <CalendarDays size={14} />
          <span>Tambah Agenda Kaderisasi</span>
        </Link>
        <Link href="/admin/collections/documents/create" className="ansor-quick-chip">
          <FileUp size={14} />
          <span>Unggah Dokumen Organisasi</span>
        </Link>
        <Link href="/admin/collections/pac" className="ansor-quick-chip">
          <Building2 size={14} />
          <span>Direktori 21 PAC</span>
        </Link>
        {canUpdateSystem && (
          <Link href="/admin/system-update" className="ansor-quick-chip ansor-quick-chip--accent">
            <RefreshCw size={14} />
            <span>Update Sistem</span>
          </Link>
        )}
      </div>

      {/* Panel Aktivitas Naskah Terbaru */}
      {recentPosts.length > 0 && (
        <div className="ansor-recent-panel">
          <div className="ansor-recent-panel__header">
            <div>
              <h3>Aktivitas Naskah &amp; Berita Terbaru</h3>
              <p>Klik judul naskah untuk langsung membuka ruang sunting redaksi</p>
            </div>
            <Link href="/admin/collections/posts" className="ansor-recent-panel__all">
              <span>Semua Naskah</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>

          <div className="ansor-recent-list">
            {recentPosts.map((post) => {
              const st = STATUS_META[post.status] || STATUS_META.draft
              return (
                <Link
                  key={String(post.id)}
                  href={`/admin/collections/posts/${post.id}`}
                  className="ansor-recent-row"
                >
                  <div className="ansor-recent-row__main">
                    <span className="ansor-recent-row__cat">{post.categoryName}</span>
                    <span className="ansor-recent-row__title">{post.title}</span>
                  </div>
                  <div className="ansor-recent-row__meta">
                    <span className={`ansor-status-pill ${st.className}`}>{st.label}</span>
                    <span className="ansor-recent-row__date">
                      {formatShortDate(post.updatedAt)}
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}

export default BeforeDashboard
