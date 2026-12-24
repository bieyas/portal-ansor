'use client'

import React from 'react'
import type { DefaultCellComponentProps } from 'payload'
import { Eye } from 'lucide-react'

export function PostViewsCell(props: DefaultCellComponentProps) {
  const count = Number(props.cellData ?? props.rowData?.views ?? 0)
  const formatted = new Intl.NumberFormat('id-ID').format(count)

  return (
    <span className="ansor-views-cell" title={`${formatted} kali dibaca`}>
      <Eye size={13} />
      <span>{formatted}</span>
    </span>
  )
}

export default PostViewsCell
