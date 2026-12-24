'use client'

import { useMemo, useState } from 'react'
import Link from 'next/link'
import { Search, MapPin, Building2 } from 'lucide-react'
import type { PortalPac } from '@/lib/sample-data'

export function PacDirectoryClient({ pacList }: { pacList: PortalPac[] }) {
  const [query, setQuery] = useState('')
  const [selectedPacSlug, setSelectedPacSlug] = useState<string>('ALL')

  const totalRanting = useMemo(
    () => pacList.reduce((acc, p) => acc + p.rantingList.length, 0),
    [pacList],
  )

  const filteredPac = useMemo(() => {
    const q = query.trim().toLowerCase()
    return pacList
      .filter((p) => (selectedPacSlug === 'ALL' ? true : p.slug === selectedPacSlug))
      .map((p) => {
        if (!q) return p
        const pacMatch = p.name.toLowerCase().includes(q) || p.kodeWilayah.includes(q)
        const matchingRanting = p.rantingList.filter((r) => r.name.toLowerCase().includes(q))
        if (pacMatch) return p
        if (matchingRanting.length > 0) return { ...p, rantingList: matchingRanting }
        return null
      })
      .filter(Boolean) as PortalPac[]
  }, [pacList, query, selectedPacSlug])

  return (
    <div className="space-y-6">
      {/* KPI Ringkas */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-100">
          <div className="text-xs font-semibold text-ansor-emerald uppercase">Total PAC</div>
          <div className="text-2xl font-extrabold text-ansor-forest mt-1">{pacList.length}</div>
          <div className="text-xs text-slate-600">Kecamatan se-Jombang</div>
        </div>
        <div className="p-4 rounded-xl bg-amber-50 border border-amber-100">
          <div className="text-xs font-semibold text-amber-700 uppercase">Total Ranting</div>
          <div className="text-2xl font-extrabold text-slate-900 mt-1">{totalRanting}</div>
          <div className="text-xs text-slate-600">302 Desa &amp; 4 Kelurahan</div>
        </div>
        <div className="p-4 rounded-xl bg-slate-50 border border-slate-200 col-span-2">
          <div className="text-xs font-semibold text-slate-500 uppercase">Cari Kecamatan / Desa</div>
          <div className="mt-2 flex flex-col sm:flex-row gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Ketik nama kecamatan atau desa..."
                className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-ansor-primary/30"
              />
            </div>
            <select
              value={selectedPacSlug}
              onChange={(e) => setSelectedPacSlug(e.target.value)}
              aria-label="Filter kecamatan"
              className="px-3 py-2 text-sm bg-white border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-ansor-primary/30"
            >
              <option value="ALL">Semua 21 PAC</option>
              {pacList.map((p) => (
                <option key={p.slug} value={p.slug}>
                  PAC {p.name}
                </option>
              ))}
            </select>
          </div>
        </div>
      </div>

      {/* Grid Kartu PAC */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {filteredPac.map((pac) => (
          <div
            key={pac.slug}
            className="rounded-xl border border-slate-200 bg-white p-5 hover:border-ansor-primary/50 hover:shadow-sm transition-all flex flex-col gap-3"
          >
            <div>
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[11px] font-mono text-slate-500">{pac.kodeWilayah}</span>
                  <h2 className="text-lg font-extrabold text-ansor-forest">
                    <Link
                      href={`/organisasi/pac/${pac.slug}`}
                      className="hover:text-ansor-emerald hover:underline decoration-2 underline-offset-4 transition-colors"
                    >
                      PAC GP Ansor {pac.name}
                    </Link>
                  </h2>
                </div>
                <span
                  className={`px-2.5 py-0.5 text-[11px] font-bold rounded-full border shrink-0 ${
                    pac.statusSk === 'Aktif'
                      ? 'bg-emerald-50 text-ansor-emerald border-emerald-200'
                      : 'bg-amber-50 text-amber-700 border-amber-200'
                  }`}
                >
                  {pac.statusSk}
                </span>
              </div>

              <div className="mt-3 flex items-center gap-3 text-xs text-slate-600">
                <span className="inline-flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5 text-ansor-emerald" />
                  {pac.rantingList.length} Ranting
                </span>
                {pac.postalCode && (
                  <span className="inline-flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-slate-400" />
                    Kode Pos {pac.postalCode}
                  </span>
                )}
              </div>

              {/* Pratinjau Daftar Ranting */}
              <div className="mt-3 flex flex-wrap gap-1.5">
                {pac.rantingList.slice(0, 6).map((r) => (
                  <span
                    key={r.code}
                    className="px-2 py-0.5 text-[11px] rounded bg-slate-100 text-slate-700"
                  >
                    {r.name}
                  </span>
                ))}
                {pac.rantingList.length > 6 && (
                  <span className="px-2 py-0.5 text-[11px] rounded bg-emerald-50 text-ansor-forest font-semibold">
                    +{pac.rantingList.length - 6} lainnya
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredPac.length === 0 && (
        <div className="text-center py-12 bg-slate-50 rounded-xl border border-slate-200 text-slate-500 text-sm">
          Tidak ditemukan PAC atau Ranting yang cocok dengan kata kunci &ldquo;{query}&rdquo;.
        </div>
      )}
    </div>
  )
}
