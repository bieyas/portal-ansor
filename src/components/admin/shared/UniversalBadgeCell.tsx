'use client'

import React from 'react'
import type { DefaultCellComponentProps } from 'payload'

interface BadgeStyle {
  label: string
  cls: string
  dot?: boolean
}

const BADGE_DICT: Record<string, BadgeStyle> = {
  // Status SK & Umum
  Aktif: { label: 'SK Aktif', cls: 'ansor-post-status--published', dot: true },
  Proses: { label: 'Masa Proses', cls: 'ansor-post-status--pending', dot: true },
  Caretaker: { label: 'Caretaker', cls: 'ansor-post-status--draft', dot: true },
  Belum: { label: 'Belum Terbentuk', cls: 'ansor-post-status--draft', dot: true },

  // Tipe Wilayah Ranting
  DESA: { label: 'Desa', cls: 'ansor-cat-chip--emerald' },
  KELURAHAN: { label: 'Kelurahan', cls: 'ansor-cat-chip--amber' },

  // Jenis Agenda Kaderisasi
  PKD: { label: 'PKD', cls: 'ansor-cat-chip--emerald' },
  PKL: { label: 'PKL', cls: 'ansor-cat-chip--teal' },
  Diklatsar: { label: 'Diklatsar Banser', cls: 'ansor-cat-chip--forest' },
  'Rutinan MDSRA': { label: 'MDS Rijalul Ansor', cls: 'ansor-cat-chip--amber' },
  Umum: { label: 'Rapat / Umum', cls: 'ansor-cat-chip--blue' },

  // Kategori Dokumen Unduhan
  'AD/ART': { label: 'AD/ART', cls: 'ansor-cat-chip--forest' },
  'PO & Regulasi': { label: 'PO & Regulasi', cls: 'ansor-cat-chip--emerald' },
  'Logo & Atribut': { label: 'Logo & Atribut', cls: 'ansor-cat-chip--amber' },
  'Materi Kaderisasi': { label: 'Materi Kaderisasi', cls: 'ansor-cat-chip--blue' },

  // Role Pengguna
  super_admin: { label: 'Superadmin', cls: 'ansor-cat-chip--amber' },
  admin: { label: 'Admin', cls: 'ansor-cat-chip--forest' },
  redaktur: { label: 'Redaktur', cls: 'ansor-cat-chip--emerald' },
  kontributor: { label: 'Kontributor', cls: 'ansor-cat-chip--teal' },
  // Legacy alias kompatibilitas
  editor: { label: 'Redaktur', cls: 'ansor-cat-chip--emerald' },
  contributor_pac: { label: 'Kontributor', cls: 'ansor-cat-chip--teal' },

  // Tingkat Organisasi (Scope Level)
  pc: { label: 'Tingkat PC', cls: 'ansor-cat-chip--amber' },
  pac: { label: 'Tingkat PAC', cls: 'ansor-cat-chip--emerald' },
  pr: { label: 'Tingkat PR', cls: 'ansor-cat-chip--teal' },
}

export function UniversalBadgeCell(props: DefaultCellComponentProps) {
  const { cellData } = props

  if (typeof cellData === 'boolean') {
    return cellData ? (
      <span className="ansor-post-status ansor-post-status--published">
        <span className="ansor-post-status__dot" />
        <span>Tampil di Menu</span>
      </span>
    ) : (
      <span className="ansor-post-status ansor-post-status--draft">
        <span className="ansor-post-status__dot" />
        <span>Tersembunyi</span>
      </span>
    )
  }

  const key = typeof cellData === 'string' ? cellData : ''
  const found = BADGE_DICT[key]

  if (!found) {
    return <span className="ansor-cat-chip ansor-cat-chip--default">{key || '—'}</span>
  }

  if (found.dot) {
    return (
      <span className={`ansor-post-status ${found.cls}`}>
        <span className="ansor-post-status__dot" />
        <span>{found.label}</span>
      </span>
    )
  }

  return <span className={`ansor-cat-chip ${found.cls}`}>{found.label}</span>
}

export default UniversalBadgeCell
