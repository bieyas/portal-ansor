'use client'

import { useState } from 'react'
import { Share2, Check, Copy, Printer } from 'lucide-react'

export function ShareButtons({ title, urlPath }: { title: string; urlPath: string }) {
  const [copied, setCopied] = useState(false)

  const getFullUrl = () => {
    if (typeof window !== 'undefined') {
      return `${window.location.origin}${urlPath}`
    }
    return `https://ansorjombang.org${urlPath}`
  }

  const handleWhatsApp = () => {
    const fullUrl = getFullUrl()
    const text = encodeURIComponent(`${title}\n\nBaca selengkapnya di Portal PC GP Ansor Jombang:\n${fullUrl}`)
    window.open(`https://wa.me/?text=${text}`, '_blank', 'noopener,noreferrer')
  }

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(getFullUrl())
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <div className="no-print flex flex-wrap items-center gap-2">
      <button
        type="button"
        onClick={handleWhatsApp}
        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition-colors cursor-pointer"
      >
        <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
        Bagikan ke WhatsApp
      </button>
      <button
        type="button"
        onClick={handleCopy}
        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-slate-200 transition-colors cursor-pointer"
      >
        {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
        {copied ? 'Tautan Disalin' : 'Salin Tautan'}
      </button>
      <button
        type="button"
        onClick={() => window.print()}
        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-100 text-slate-700 text-xs font-semibold hover:bg-slate-200 transition-colors cursor-pointer"
      >
        <Printer className="w-3.5 h-3.5" aria-hidden="true" />
        Cetak
      </button>
    </div>
  )
}
