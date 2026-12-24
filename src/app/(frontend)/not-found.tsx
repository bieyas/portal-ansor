import Link from 'next/link'
import { ArrowLeft, Search } from 'lucide-react'

export default function NotFound() {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="max-w-xl mx-auto text-center p-8 sm:p-10 rounded-2xl bg-slate-50 border border-slate-200 space-y-5">
        <span className="inline-flex items-center px-3 py-1 rounded-full bg-emerald-100 text-ansor-forest text-xs font-extrabold uppercase tracking-wider">
          Halaman Tidak Ditemukan · 404
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-ansor-forest">
          Maaf, halaman atau artikel yang Anda cari tidak tersedia
        </h1>
        <p className="text-sm text-slate-600 leading-relaxed">
          Tautan mungkin telah diperbarui atau dipindahkan. Silakan kembali ke beranda atau gunakan
          pencarian portal PC GP Ansor Kabupaten Jombang.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-ansor-primary text-white text-xs font-bold hover:bg-ansor-forest transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Beranda
          </Link>
          <Link
            href="/cari"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-white border border-slate-300 text-slate-700 text-xs font-bold hover:border-ansor-primary transition-colors"
          >
            <Search className="w-4 h-4" />
            Cari Berita / PAC
          </Link>
        </div>
      </div>
    </div>
  )
}
