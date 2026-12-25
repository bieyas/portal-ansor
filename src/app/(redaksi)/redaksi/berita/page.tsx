import Link from 'next/link'
import { getPayload } from 'payload'
import config from '@payload-config'
import type { Where } from 'payload'
import { PenLine, ExternalLink, Eye, Image as ImageIcon } from 'lucide-react'
import { requireRedaksiUser } from '@/lib/redaksi-auth'
import { RedaksiShell } from '@/components/redaksi/RedaksiShell'
import { formatTanggalId } from '@/lib/cms'

export const dynamic = 'force-dynamic'

const STATUS_META: Record<string, { label: string; cls: string }> = {
  published: { label: 'Terbit', cls: 'bg-emerald-50 text-ansor-emerald border-emerald-200' },
  pending_review: { label: 'Menunggu Review', cls: 'bg-amber-50 text-amber-700 border-amber-200' },
  draft: { label: 'Draft', cls: 'bg-slate-100 text-slate-600 border-slate-200' },
}

export default async function RedaksiBeritaPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string; headline?: string }>
}) {
  const { status, headline } = await searchParams
  const user = await requireRedaksiUser()
  const payload = await getPayload({ config })

  const scopeFilter: Where =
    user.role === 'super_admin' || user.role === 'redaktur' || user.scopeLevel === 'pc'
      ? {}
      : user.role === 'admin' && user.scopeLevel === 'pac' && user.pacId
        ? { pac: { equals: user.pacId } }
        : user.role === 'admin' && user.scopeLevel === 'pr' && user.rantingId
          ? { ranting: { equals: user.rantingId } }
          : { author: { equals: user.id } }

  const activeFilter: Where =
    headline === 'true'
      ? { isHeadline: { equals: true } }
      : status && ['published', 'pending_review', 'draft'].includes(status)
        ? { status: { equals: status } }
        : {}

  const finalWhere: Where =
    Object.keys(scopeFilter).length === 0
      ? activeFilter
      : Object.keys(activeFilter).length === 0
        ? scopeFilter
        : { and: [scopeFilter, activeFilter] }

  const combine = (extra: Where): Where =>
    Object.keys(scopeFilter).length === 0 ? extra : { and: [scopeFilter, extra] }

  const [postsRes, pendRes] = await Promise.all([
    payload.find({
      collection: 'posts',
      where: finalWhere,
      sort: '-updatedAt',
      limit: 50,
      depth: 2,
    }),
    payload.count({ collection: 'posts', where: combine({ status: { equals: 'pending_review' } }) }),
  ])

  const tabs = [
    { key: 'all', label: 'Semua', href: '/redaksi/berita', active: !status && headline !== 'true' },
    { key: 'published', label: 'Terbit', href: '/redaksi/berita?status=published', active: status === 'published' },
    { key: 'pending', label: `Menunggu Review (${pendRes.totalDocs})`, href: '/redaksi/berita?status=pending_review', active: status === 'pending_review' },
    { key: 'draft', label: 'Draft', href: '/redaksi/berita?status=draft', active: status === 'draft' },
    { key: 'headline', label: 'Headline', href: '/redaksi/berita?headline=true', active: headline === 'true' },
  ]

  return (
    <RedaksiShell user={user} pendingCount={pendRes.totalDocs}>
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-ansor-forest">Berita &amp; Khutbah</h1>
            <p className="text-xs text-slate-600 mt-0.5">
              Kelola naskah berita, khazanah Aswaja, dan khutbah Jumat sesuai wewenang Anda.
            </p>
          </div>
          <Link
            href="/admin/collections/posts/create"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-ansor-gold text-slate-950 font-extrabold text-xs hover:bg-amber-400 transition-colors"
          >
            <PenLine className="w-4 h-4" />
            <span>Tulis Berita Baru</span>
          </Link>
        </div>

        {/* 1-Click Tabs */}
        <div className="flex flex-wrap gap-2 bg-white p-2 rounded-2xl border border-slate-200">
          {tabs.map((t) => (
            <Link
              key={t.key}
              href={t.href}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors ${
                t.active
                  ? 'bg-ansor-forest text-white'
                  : 'text-slate-600 hover:bg-emerald-50 hover:text-ansor-forest'
              }`}
            >
              {t.label}
            </Link>
          ))}
        </div>

        {/* List Table */}
        <div className="rounded-2xl bg-white border border-slate-200 overflow-x-auto shadow-2xs">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-[11px] uppercase tracking-wider text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3">Judul &amp; Naskah</th>
                <th className="px-4 py-3">Rubrik</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Pembaca</th>
                <th className="px-4 py-3">Tanggal</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {postsRes.docs.map((post) => {
                const catObj =
                  post.category && typeof post.category === 'object'
                    ? (post.category as { name?: string; slug?: string })
                    : { name: 'Umum', slug: 'kabar-cabang' }
                const media =
                  post.featuredImage && typeof post.featuredImage === 'object'
                    ? (post.featuredImage as { url?: string; sizes?: { thumbnail?: { url?: string } } })
                    : null
                const thumb = media?.sizes?.thumbnail?.url || media?.url || null
                const st = STATUS_META[post.status || 'draft'] || STATUS_META.draft

                return (
                  <tr key={post.id} className="hover:bg-emerald-50/40 transition-colors">
                    <td className="px-4 py-3 min-w-[280px]">
                      <div className="flex items-center gap-3">
                        <div className="w-14 h-9 rounded-lg bg-slate-100 border border-slate-200 overflow-hidden shrink-0 flex items-center justify-center">
                          {thumb ? (
                            <img src={thumb} alt="" className="w-full h-full object-cover" />
                          ) : (
                            <ImageIcon className="w-4 h-4 text-slate-400" />
                          )}
                        </div>
                        <div className="min-w-0">
                          <Link
                            href={`/admin/collections/posts/${post.id}`}
                            className="font-bold text-slate-900 hover:text-ansor-emerald line-clamp-2"
                          >
                            {post.title}
                          </Link>
                          {post.status === 'published' && (
                            <a
                              href={`/${catObj.slug || 'kabar-cabang'}/${post.slug}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-[11px] font-semibold text-ansor-emerald hover:underline mt-0.5"
                            >
                              Lihat di Web <ExternalLink className="w-3 h-3" />
                            </a>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className="px-2 py-0.5 rounded bg-emerald-50 text-ansor-emerald text-xs font-bold">
                        {catObj.name}
                      </span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap">
                      <span className={`px-2.5 py-0.5 rounded-full border text-xs font-bold ${st.cls}`}>
                        {st.label}
                      </span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-xs font-semibold text-slate-700 tabular-nums">
                      <span className="inline-flex items-center gap-1">
                        <Eye className="w-3.5 h-3.5 text-slate-400" />
                        {new Intl.NumberFormat('id-ID').format(post.views || 0)}
                      </span>
                    </td>
                    <td className="px-4 py-3 whitespace-nowrap text-xs text-slate-500">
                      {formatTanggalId(post.publishedAt || post.updatedAt)}
                    </td>
                  </tr>
                )
              })}
              {postsRes.docs.length === 0 && (
                <tr>
                  <td colSpan={5} className="px-4 py-10 text-center text-sm text-slate-500">
                    Tidak ada berita pada filter ini.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </RedaksiShell>
  )
}
