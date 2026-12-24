'use client'

import React from 'react'
import type { DefaultCellComponentProps } from 'payload'
import { MapPin } from 'lucide-react'

export function RelationChipCell(props: DefaultCellComponentProps) {
  const { cellData, field } = props
  const fieldName = 'name' in field ? field.name : ''
  const obj =
    cellData && typeof cellData === 'object'
      ? (cellData as { name?: string; title?: string })
      : null
  const label = obj?.name || obj?.title || (typeof cellData === 'string' ? cellData : '')

  if (!label) {
    return <span className="ansor-highlight-empty">—</span>
  }

  const prefix = fieldName === 'ranting' ? 'PR' : 'PAC'

  return (
    <span className="ansor-rel-chip">
      <MapPin size={11} />
      <span>
        {prefix} {label}
      </span>
    </span>
  )
}

export default RelationChipCell
