'use client'

import React from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Plus } from 'lucide-react'
import type { BeforeListTableClientProps } from 'payload'

interface TabOption {
  label: string
  field?: string
  value?: string
  dotClass: string
}

const COLLECTION_TABS: Record<
  string,
  { createLabel: string; tabs: TabOption[] }
> = {
  pac: {
    createLabel: 'Tambah PAC',
    tabs: [
      { label: 'Semua 21 PAC', dotClass: 'ansor-tab-dot--all' },
      { label: 'SK Aktif', field: 'statusSk', value: 'Aktif', dotClass: 'ansor-tab-dot--published' },
      { label: 'Masa Proses', field: 'statusSk', value: 'Proses', dotClass: 'ansor-tab-dot--pending' },
      { label: 'Caretaker', field: 'statusSk', value: 'Caretaker', dotClass: 'ansor-tab-dot--draft' },
    ],
  },
  ranting: {
    createLabel: 'Tambah Ranting',
    tabs: [
      { label: 'Semua 306 Ranting', dotClass: 'ansor-tab-dot--all' },
      { label: 'Desa', field: 'tipe', value: 'DESA', dotClass: 'ansor-tab-dot--published' },
      { label: 'Kelurahan', field: 'tipe', value: 'KELURAHAN', dotClass: 'ansor-tab-dot--pending' },
      { label: 'SK Aktif', field: 'statusSk', value: 'Aktif', dotClass: 'ansor-tab-dot--published' },
      { label: 'Proses / Belum', field: 'statusSk', value: 'Belum', dotClass: 'ansor-tab-dot--draft' },
    ],
  },
  events: {
    createLabel: 'Tambah Agenda Baru',
    tabs: [
      { label: 'Semua Agenda', dotClass: 'ansor-tab-dot--all' },
      { label: 'PKD', field: 'jenis', value: 'PKD', dotClass: 'ansor-tab-dot--published' },
      { label: 'PKL', field: 'jenis', value: 'PKL', dotClass: 'ansor-tab-dot--published' },
      { label: 'Diklatsar Banser', field: 'jenis', value: 'Diklatsar', dotClass: 'ansor-tab-dot--pending' },
      { label: 'Rutinan MDSRA', field: 'jenis', value: 'Rutinan MDSRA', dotClass: 'ansor-tab-dot--pending' },
    ],
  },
  documents: {
    createLabel: 'Unggah Dokumen',
    tabs: [
      { label: 'Semua Dokumen', dotClass: 'ansor-tab-dot--all' },
      { label: 'AD/ART', field: 'kategori', value: 'AD/ART', dotClass: 'ansor-tab-dot--published' },
      { label: 'PO & Regulasi', field: 'kategori', value: 'PO & Regulasi', dotClass: 'ansor-tab-dot--published' },
      { label: 'Logo & Atribut', field: 'kategori', value: 'Logo & Atribut', dotClass: 'ansor-tab-dot--pending' },
      { label: 'Materi Kaderisasi', field: 'kategori', value: 'Materi Kaderisasi', dotClass: 'ansor-tab-dot--all' },
    ],
  },
  users: {
    createLabel: 'Tambah Pengguna',
    tabs: [
      { label: 'Semua Pengguna', dotClass: 'ansor-tab-dot--all' },
      { label: 'Superadmin', field: 'role', value: 'super_admin', dotClass: 'ansor-tab-dot--pending' },
      { label: 'Admin', field: 'role', value: 'admin', dotClass: 'ansor-tab-dot--published' },
      { label: 'Redaktur', field: 'role', value: 'redaktur', dotClass: 'ansor-tab-dot--published' },
      { label: 'Kontributor', field: 'role', value: 'kontributor', dotClass: 'ansor-tab-dot--all' },
    ],
  },
}

export function CollectionQuickTabs(props: BeforeListTableClientProps) {
  const { collectionSlug, hasCreatePermission, newDocumentURL } = props
  const searchParams = useSearchParams()
  const config = COLLECTION_TABS[collectionSlug]
  if (!config) return null

  const limit = searchParams.get('limit') || '10'
  const baseUrl = `/admin/collections/${collectionSlug}?limit=${encodeURIComponent(limit)}&depth=1`

  return (
    <div className="ansor-posts-desk-bar">
      <div className="ansor-posts-tabs" role="tablist" aria-label="Filter Cepat Koleksi">
        {config.tabs.map((tab) => {
          const paramKey = tab.field ? `where[${tab.field}][equals]` : null
          const currentVal = paramKey ? searchParams.get(paramKey) : null
          const hasAnyFilter = Array.from(searchParams.keys()).some((k) => k.startsWith('where['))
          const isActive = paramKey ? currentVal === tab.value : !hasAnyFilter
          const href =
            paramKey && tab.value
              ? `${baseUrl}&${encodeURIComponent(paramKey)}=${encodeURIComponent(tab.value)}`
              : baseUrl

          return (
            <Link
              key={tab.label}
              href={href}
              role="tab"
              aria-selected={isActive}
              className={`ansor-posts-tab ${isActive ? 'is-active' : ''}`}
            >
              <span className={`ansor-tab-dot ${tab.dotClass}`} />
              <span>{tab.label}</span>
            </Link>
          )
        })}
      </div>

      {hasCreatePermission && newDocumentURL && (
        <Link href={newDocumentURL} className="ansor-posts-create-cta">
          <Plus size={15} />
          <span>{config.createLabel}</span>
        </Link>
      )}
    </div>
  )
}

export default CollectionQuickTabs
