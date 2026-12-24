'use client'

import React from 'react'
import Link from 'next/link'
import type { DefaultCellComponentProps } from 'payload'
import {
  Building2,
  MapPin,
  CalendarDays,
  FileText,
  FolderKanban,
  Tag,
  ExternalLink,
} from 'lucide-react'

export function RichTitleCell(props: DefaultCellComponentProps) {
  const { cellData, rowData, linkURL, collectionSlug } = props
  const rawTitle = typeof cellData === 'string' && cellData.trim() ? cellData : '(Tanpa Nama)'
  const editHref = linkURL || `/admin/collections/${collectionSlug}/${rowData?.id}`

  // 1. Pengguna & Redaksi: Avatar inisial + nama + jabatan
  if (collectionSlug === 'users') {
    const initial = rawTitle.trim().charAt(0).toUpperCase()
    const jabatan = typeof rowData?.jabatan === 'string' ? rowData.jabatan : null
    return (
      <div className="ansor-entity-cell">
        <span className="ansor-entity-cell__avatar">{initial}</span>
        <div className="ansor-entity-cell__body">
          <Link href={editHref} className="ansor-cell-title__link">
            {rawTitle}
          </Link>
          {jabatan && <span className="ansor-entity-cell__sub">{jabatan}</span>}
        </div>
      </div>
    )
  }

  // 2. PAC Kecamatan: Ikon gedung + PAC GP Ansor <Name> + Lihat Web
  if (collectionSlug === 'pac') {
    const slug = typeof rowData?.slug === 'string' ? rowData.slug : ''
    const postal = typeof rowData?.postalCode === 'string' ? rowData.postalCode : ''
    return (
      <div className="ansor-entity-cell">
        <span className="ansor-entity-cell__icon ansor-kpi-icon--forest">
          <Building2 size={15} />
        </span>
        <div className="ansor-entity-cell__body">
          <Link href={editHref} className="ansor-cell-title__link">
            PAC GP Ansor {rawTitle}
          </Link>
          <div className="ansor-cell-title__sub">
            {postal && <span>Kode Pos {postal}</span>}
            {slug && (
              <a
                href={`/organisasi/pac/${slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="ansor-cell-title__preview"
                onClick={(e) => e.stopPropagation()}
              >
                <span>Lihat Web</span>
                <ExternalLink size={10} />
              </a>
            )}
          </div>
        </div>
      </div>
    )
  }

  // 3. Rubrik & Kategori
  if (collectionSlug === 'categories') {
    const slug = typeof rowData?.slug === 'string' ? rowData.slug : ''
    return (
      <div className="ansor-entity-cell">
        <span className="ansor-entity-cell__icon ansor-kpi-icon--emerald">
          <FolderKanban size={15} />
        </span>
        <div className="ansor-entity-cell__body">
          <Link href={editHref} className="ansor-cell-title__link">
            {rawTitle}
          </Link>
          {slug && (
            <div className="ansor-cell-title__sub">
              <a
                href={`/kanal/${slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className="ansor-cell-title__preview"
                onClick={(e) => e.stopPropagation()}
              >
                <span>/kanal/{slug}</span>
                <ExternalLink size={10} />
              </a>
            </div>
          )}
        </div>
      </div>
    )
  }

  // 4. Agenda, Dokumen, Ranting, Tag
  const IconComp =
    collectionSlug === 'events'
      ? CalendarDays
      : collectionSlug === 'documents'
        ? FileText
        : collectionSlug === 'ranting'
          ? MapPin
          : Tag

  const subText =
    collectionSlug === 'events' && typeof rowData?.penyelenggara === 'string'
      ? rowData.penyelenggara
      : collectionSlug === 'documents' && typeof rowData?.deskripsi === 'string'
        ? rowData.deskripsi
        : null

  return (
    <div className="ansor-entity-cell">
      <span className="ansor-entity-cell__icon ansor-kpi-icon--emerald">
        <IconComp size={15} />
      </span>
      <div className="ansor-entity-cell__body">
        <Link href={editHref} className="ansor-cell-title__link">
          {rawTitle}
        </Link>
        {subText && <span className="ansor-entity-cell__sub line-clamp-1">{subText}</span>}
      </div>
    </div>
  )
}

export default RichTitleCell
