'use client'

import React from 'react'
import Link from 'next/link'
import type { DefaultCellComponentProps } from 'payload'
import { Image as ImageIcon, ExternalLink, MapPin, User } from 'lucide-react'

export function PostTitleCell(props: DefaultCellComponentProps) {
  const { cellData, rowData, linkURL } = props
  const title = typeof cellData === 'string' && cellData.trim() ? cellData : '(Tanpa Judul)'
  const editHref = linkURL || `/admin/collections/posts/${rowData?.id}`

  // Ekstrak thumbnail gambar jika sudah diunggah (depth=1)
  const media =
    rowData?.featuredImage && typeof rowData.featuredImage === 'object'
      ? (rowData.featuredImage as {
          url?: string
          sizes?: { thumbnail?: { url?: string }; card?: { url?: string } }
        })
      : null
  const thumbUrl = media?.sizes?.thumbnail?.url || media?.sizes?.card?.url || media?.url || null

  // Ekstrak penulis / editor & PAC
  const authorName =
    rowData?.author && typeof rowData.author === 'object'
      ? (rowData.author as { fullName?: string; email?: string }).fullName ||
        (rowData.author as { email?: string }).email
      : typeof rowData?.editorName === 'string' && rowData.editorName
        ? rowData.editorName
        : null

  const pacName =
    rowData?.pac && typeof rowData.pac === 'object'
      ? (rowData.pac as { name?: string }).name
      : null

  const catSlug =
    rowData?.category && typeof rowData.category === 'object'
      ? (rowData.category as { slug?: string }).slug || 'kabar-cabang'
      : 'kabar-cabang'

  const slug = typeof rowData?.slug === 'string' ? rowData.slug : ''
  const isPublished = rowData?.status === 'published'
  const publicUrl = isPublished && slug ? `/${catSlug}/${slug}` : null

  return (
    <div className="ansor-cell-title">
      <Link href={editHref} className="ansor-cell-title__thumb" tabIndex={-1} aria-hidden="true">
        {thumbUrl ? (
          <img src={thumbUrl} alt="" loading="lazy" />
        ) : (
          <span className="ansor-cell-title__thumb-empty" title="Belum ada gambar utama">
            <ImageIcon size={16} />
          </span>
        )}
      </Link>

      <div className="ansor-cell-title__body">
        <Link href={editHref} className="ansor-cell-title__link">
          {title}
        </Link>

        <div className="ansor-cell-title__sub">
          {authorName && (
            <span className="ansor-cell-title__meta">
              <User size={11} />
              {authorName}
            </span>
          )}
          {pacName && (
            <span className="ansor-cell-title__pac">
              <MapPin size={11} />
              PAC {pacName}
            </span>
          )}
          {publicUrl && (
            <a
              href={publicUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="ansor-cell-title__preview"
              title="Lihat tayangan berita di portal publik"
              onClick={(e) => e.stopPropagation()}
            >
              <span>Lihat Web</span>
              <ExternalLink size={11} />
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

export default PostTitleCell
