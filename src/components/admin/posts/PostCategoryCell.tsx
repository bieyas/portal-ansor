'use client'

import React from 'react'
import type { DefaultCellComponentProps } from 'payload'

const CATEGORY_STYLE: Record<string, string> = {
  'kabar-cabang': 'ansor-cat-chip--emerald',
  'pac-ranting': 'ansor-cat-chip--teal',
  banser: 'ansor-cat-chip--forest',
  'mds-rijalul-ansor': 'ansor-cat-chip--gold',
  khutbah: 'ansor-cat-chip--amber',
  aswaja: 'ansor-cat-chip--emerald',
  opini: 'ansor-cat-chip--blue',
}

export function PostCategoryCell(props: DefaultCellComponentProps) {
  const { cellData, rowData } = props
  const catObj =
    cellData && typeof cellData === 'object'
      ? (cellData as { name?: string; slug?: string })
      : rowData?.category && typeof rowData.category === 'object'
        ? (rowData.category as { name?: string; slug?: string })
        : null

  const name = catObj?.name || (typeof cellData === 'string' ? cellData : 'Umum')
  const slug = catObj?.slug || ''
  const variant = CATEGORY_STYLE[slug] || 'ansor-cat-chip--default'

  return <span className={`ansor-cat-chip ${variant}`}>{name}</span>
}

export default PostCategoryCell
