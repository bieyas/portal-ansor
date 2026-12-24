'use client'

import React from 'react'
import type { DefaultCellComponentProps } from 'payload'

export function CountUnitCell(props: DefaultCellComponentProps) {
  const { cellData, field } = props
  const num = Number(cellData ?? 0)
  const fieldName = 'name' in field ? field.name : ''

  if (fieldName === 'totalRanting') {
    return <span className="ansor-count-pill">{num} Ranting</span>
  }
  if (fieldName === 'order') {
    return <span className="ansor-count-pill">Urutan #{num}</span>
  }
  if (fieldName === 'tahun') {
    return <span className="ansor-count-pill">{num}</span>
  }

  return <span className="ansor-count-pill">{new Intl.NumberFormat('id-ID').format(num)}</span>
}

export default CountUnitCell
