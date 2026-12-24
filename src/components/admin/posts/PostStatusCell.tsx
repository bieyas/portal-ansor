'use client'

import React from 'react'
import type { DefaultCellComponentProps } from 'payload'

const STATUS_MAP: Record<string, { label: string; cls: string }> = {
  published: { label: 'Terbit', cls: 'ansor-post-status--published' },
  pending_review: { label: 'Menunggu Review', cls: 'ansor-post-status--pending' },
  draft: { label: 'Draft', cls: 'ansor-post-status--draft' },
}

export function PostStatusCell(props: DefaultCellComponentProps) {
  const raw = typeof props.cellData === 'string' ? props.cellData : 'draft'
  const meta = STATUS_MAP[raw] || STATUS_MAP.draft

  return (
    <span className={`ansor-post-status ${meta.cls}`}>
      <span className="ansor-post-status__dot" />
      <span>{meta.label}</span>
    </span>
  )
}

export default PostStatusCell
