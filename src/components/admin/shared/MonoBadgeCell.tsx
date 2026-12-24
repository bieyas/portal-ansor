'use client'

import React from 'react'
import type { DefaultCellComponentProps } from 'payload'

export function MonoBadgeCell(props: DefaultCellComponentProps) {
  const val = typeof props.cellData === 'string' ? props.cellData : ''
  if (!val) return <span className="ansor-highlight-empty">—</span>

  return <code className="ansor-mono-pill">{val}</code>
}

export default MonoBadgeCell
