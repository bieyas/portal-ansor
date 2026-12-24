import React from 'react'

interface LexicalNode {
  type?: string
  tag?: string
  text?: string
  format?: number
  listType?: string
  url?: string
  children?: LexicalNode[]
}

function renderNode(node: LexicalNode, idx: number): React.ReactNode {
  if (node.type === 'text') {
    let el: React.ReactNode = node.text || ''
    const fmt = node.format || 0
    if (fmt & 1) el = <strong key={`b-${idx}`}>{el}</strong>
    if (fmt & 2) el = <em key={`i-${idx}`}>{el}</em>
    return <React.Fragment key={idx}>{el}</React.Fragment>
  }

  const children = (node.children || []).map((child, i) => renderNode(child, i))

  switch (node.type) {
    case 'paragraph':
      return (
        <p key={idx} className="mb-5 leading-relaxed text-slate-800">
          {children}
        </p>
      )
    case 'heading': {
      const Tag = (node.tag === 'h2' || node.tag === 'h3' || node.tag === 'h4'
        ? node.tag
        : 'h2') as 'h2' | 'h3' | 'h4'
      return (
        <Tag key={idx} className="text-xl font-bold text-slate-900 mt-7 mb-3">
          {children}
        </Tag>
      )
    }
    case 'quote':
      return (
        <blockquote
          key={idx}
          className="my-6 pl-4 border-l-4 border-ansor-primary bg-emerald-50/50 py-3 pr-4 rounded-r-lg italic text-slate-700"
        >
          {children}
        </blockquote>
      )
    case 'list':
      return node.listType === 'number' ? (
        <ol key={idx} className="list-decimal pl-6 mb-5 space-y-1.5 text-slate-800">
          {children}
        </ol>
      ) : (
        <ul key={idx} className="list-disc pl-6 mb-5 space-y-1.5 text-slate-800">
          {children}
        </ul>
      )
    case 'listitem':
      return <li key={idx}>{children}</li>
    default:
      return <React.Fragment key={idx}>{children}</React.Fragment>
  }
}

export function RichTextRenderer({
  content,
  plainParagraphs,
}: {
  content?: unknown
  plainParagraphs?: string[]
}) {
  const root = (content as { root?: { children?: LexicalNode[] } } | null)?.root
  if (root?.children && root.children.length > 0) {
    return <div>{root.children.map((n, i) => renderNode(n, i))}</div>
  }

  if (plainParagraphs && plainParagraphs.length > 0) {
    return (
      <div>
        {plainParagraphs.map((p, idx) => (
          <p key={idx} className="mb-5 leading-relaxed text-slate-800">
            {p}
          </p>
        ))}
      </div>
    )
  }

  return null
}
