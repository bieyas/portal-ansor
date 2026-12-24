'use client'

import React from 'react'
import type { DefaultCellComponentProps } from 'payload'
import { Star, Sparkles } from 'lucide-react'

export function PostHighlightCell(props: DefaultCellComponentProps) {
  const { cellData, rowData } = props
  const isHeadline = Boolean(cellData ?? rowData?.isHeadline)
  const isEditorsPick = Boolean(rowData?.isEditorsPick)

  if (!isHeadline && !isEditorsPick) {
    return <span className="ansor-highlight-empty">Reguler</span>
  }

  return (
    <div className="ansor-highlight-wrap">
      {isHeadline && (
        <span className="ansor-highlight-badge ansor-highlight-badge--headline">
          <Star size={11} />
          <span>Headline</span>
        </span>
      )}
      {isEditorsPick && (
        <span className="ansor-highlight-badge ansor-highlight-badge--pick">
          <Sparkles size={11} />
          <span>Pilihan</span>
        </span>
      )}
    </div>
  )
}

export default PostHighlightCell
