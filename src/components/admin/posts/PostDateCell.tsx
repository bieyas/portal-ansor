'use client'

import React from 'react'
import type { DefaultCellComponentProps } from 'payload'

export function PostDateCell(props: DefaultCellComponentProps) {
  const raw = props.cellData || props.rowData?.publishedAt || props.rowData?.updatedAt
  if (!raw) {
    return <span className="ansor-highlight-empty">Belum dijadwalkan</span>
  }

  try {
    const dt = new Date(String(raw))
    const datePart = new Intl.DateTimeFormat('id-ID', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      timeZone: 'Asia/Jakarta',
    }).format(dt)

    const timePart = new Intl.DateTimeFormat('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: 'Asia/Jakarta',
    }).format(dt)

    return (
      <div className="ansor-date-cell">
        <span className="ansor-date-cell__date">{datePart}</span>
        <span className="ansor-date-cell__time">{timePart} WIB</span>
      </div>
    )
  } catch {
    return <span>{String(raw)}</span>
  }
}

export default PostDateCell
