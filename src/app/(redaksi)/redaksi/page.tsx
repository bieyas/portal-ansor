import Link from 'next/link'
import { getPayload } from 'payload'
import config from '@payload-config'
import {
  Newspaper,
  Clock,
  FileEdit,
  Star,
  PenLine,
  ArrowUpRight,
  CalendarDays,
  Image as ImageIcon,
} from 'lucide-react'
import { requireRedaksiUser } from '@/lib/redaksi-auth'
import { RedaksiShell } from '@/components/redaksi/RedaksiShell'
import { formatTanggalId } from '@/lib/cms'
import type { Where } from 'payload'

export const dynamic = 'force-dynamic'

const STATUS_STYLE: Record<string, { label: string; cls: string }> = {
  published: { label: 'Terbit', cls: 'bg-emerald-50 text-ansor-emerald border-emerald-200' },
  pending_review: { label: 'Menunggu Review', cls: 'bg-amber-50 text-amber-700 border-amber-200' },
  draft: { label: 'Draft', cls: 'bg-slate-100 text-slate-600 border-slate-200' },
}

export default async function RedaksiDashboardPage() {
  const user = await requireRedaksiUser()
  const payload = await getPayload({ config })

  // Isolasi scope tampilan sesuai role & wilayah user
  const scopeFilter: Where =
    user.role === 'super_admin' || user.role === 'redaktur' || user.scopeLevel === 'pc'
      ? {}
      : user.role === 'admin' && user.scopeLevel === 'pac' && user.pacId
        ? { pac: { equals: user.pacId } }
        : user.role === 'admin' && user.scopeLevel === 'pr' && user.rantingId
          ? { ranting: { equals: user.rantingId } }
          : { author: { equals: user.id } }

  const combine = (extra: Where): Where =>
    Object.keys(scopeFilter).length === 0 ? extra : { and: [scopeFilter, extra] }

  const [pubRes, pendRes, draftRes, headRes, recentRes] = await Promise.all([
    payload.count({ collection: 'posts', where: combine({ status: { equals: 'published' } }) }),
    payload.count({ collection: 'posts', where: combine({ status: { equals: 'pending_review' } }) }),
    payload.count({ collection: 'posts', where: combine({ status: { equals: 'draft' } }) }),
    payload.count({ collection: 'posts', where: combine({ isHeadline: { equals: true } }) }),
    payload.find({
      collection: 'posts',
      where: scopeFilter,
      sort: '-updatedAt',
      limit: 6,
      depth: 1,
    }),
  ])

  const scopeBadge =
    user.scopeLevel === 'pr' && user.rantingName
      ? `PR ${user.rantingName}`
      : user.scopeLevel === 'pac' && user.pacName
        ? `PAC ${user.pacName}`
        : 'Seluruh Kabupaten Jombang'

  return (
    <RedaksiShell user={user} pendingCount={pendRes.totalDocs}>
      <div className="space-y-6">
        {/* Hero Banner */}
        <div className="rounded-2xl bg-gradient-to-br from-ansor-forest via-ansor-primary to-emerald-800 text-white p-6 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-sm">
          <div className="space-y-1.5">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full bg-amber-400/20 border border-amber-300/30 text-amber-200 text-[11px] font-bold uppercase tracking-wider">
              {user.roleLabel} · {scopeBadge}
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Assalamu&apos;alaikum, {user.fullName}
            </h1>
            <p className="text-sm text-emerald-100/90">
              {user.canPublish
                ? 'Anda memiliki wewenang menulis dan menerbitkan berita pada lingkup wilayah Anda.'
                : 'Tulis berita/liputan kegiatan dan kirimkan sebagai "Menunggu Review" untuk dikurasi.'}
            </p>
          </div>
          <Link
            href="/admin/collections/posts/create"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-ansor-gold text-slate-950 font-extrabold text-sm hover:bg-amber-400 transition-colors shrink-0"
          >
            <PenLine className="w-4 h-4" />
            <span>Tulis Berita Baru</span>
          </Link>
        </div>

        {/* 4 KPI */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Link
            href="/redaksi/berita?status=published"
            className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-ansor-primary transition-all space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-slate-500">Terbit</span>
              <Newspaper className="w-4 h-4 text-ansor-emerald" />
            </div>
            <div className="text-3xl font-extrabold text-ansor-forest tabular-nums">
              {pubRes.totalDocs}
            </div>
          </Link>

          <Link
            href="/redaksi/berita?status=pending_review"
            className={`p-5 rounded-2xl border transition-all space-y-2 ${
              pendRes.totalDocs > 0
                ? 'bg-amber-50/70 border-amber-300 hover:border-amber-500'
                : 'bg-white border-slate-200 hover:border-ansor-primary'
            }`}
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-slate-500">Menunggu Review</span>
              <Clock className="w-4 h-4 text-amber-600" />
            </div>
            <div className="text-3xl font-extrabold text-amber-700 tabular-nums">
              {pendRes.totalDocs}
            </div>
          </Link>

          <Link
            href="/redaksi/berita?status=draft"
            className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-ansor-primary transition-all space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-slate-500">Draft</span>
              <FileEdit className="w-4 h-4 text-slate-400" />
            </div>
            <div className="text-3xl font-extrabold text-slate-800 tabular-nums">
              {draftRes.totalDocs}
            </div>
          </Link>

          <Link
            href="/redaksi/berita?headline=true"
            className="p-5 rounded-2xl bg-white border border-slate-200 hover:border-ansor-primary transition-all space-y-2"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold uppercase text-slate-500">Headline</span>
              <Star className="w-4 h-4 text-amber-500" />
            </div>
            <div className="text-3xl font-extrabold text-ansor-forest tabular-nums">
              {headRes.totalDocs}
            </div>
          </Link>
        </div>

        {/* Quick Actions */}
        <div className="flex flex-wrap gap-2.5">
          <Link
            href="/admin/collections/posts/create"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:border-ansor-primary hover:text-ansor-forest transition-colors"
          >
            <PenLine className="w-3.5 h-3.5 text-ansor-emerald" />
            Tulis Artikel / Khutbah
          </Link>
          <Link
            href="/redaksi/agenda"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:border-ansor-primary hover:text-ansor-forest transition-colors"
          >
            <CalendarDays className="w-3.5 h-3.5 text-ansor-emerald" />
            Kelola Agenda &amp; Event
          </Link>
          <Link
            href="/admin/collections/media"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-slate-200 text-xs font-bold text-slate-700 hover:border-ansor-primary hover:text-ansor-forest transition-colors"
          >
            <ImageIcon className="w-3.5 h-3.5 text-ansor-emerald" />
            Pustaka Foto &amp; Media
          </Link>
        </div>

        {/* Naskah Terbaru */}
        <div className="rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-2xs">
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-extrabold text-ansor-forest">
                Naskah &amp; Berita Terbaru
              </h2>
              <p className="text-xs text-slate-500">Klik judul untuk langsung menyunting di editor</p>
            </div>
            <Link
              href="/redaksi/berita"
              className="inline-flex items-center gap-1 text-xs font-bold text-ansor-emerald hover:underline"
            >
              Lihat Semua <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="divide-y divide-slate-100">
            {recentRes.docs.map((post) => {
              const cat =
                post.category && typeof post.category === 'object'
                  ? (post.category as { name?: string }).name || 'Umum'
                  : 'Umum'
              const st = STATUS_STYLE[post.status || 'draft'] || STATUS_STYLE.draft
              return (
                <Link
                  key={post.id}
                  href={`/admin/collections/posts/${post.id}`}
                  className="px-5 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 hover:bg-emerald-50/50 transition-colors"
                >
                  <div className="min-w-0 flex items-center gap-2.5">
                    <span className="px-2 py-0.5 rounded bg-emerald-50 text-ansor-emerald text-[11px] font-bold shrink-0">
                      {cat}
                    </span>
                    <span className="text-sm font-bold text-slate-900 truncate">{post.title}</span>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <span className={`px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${st.cls}`}>
                      {st.label}
                    </span>
                    <span className="text-xs text-slate-400">
                      {formatTanggalId(post.updatedAt)}
                    </span>
                  </div>
                </Link>
              )
            })}
            {recentRes.docs.length === 0 && (
              <div className="p-8 text-center text-sm text-slate-500">
                Belum ada berita di lingkup wilayah Anda. Klik <strong>Tulis Berita Baru</strong> untuk memulai.
              </div>
            )}
          </div>
        </div>
      </div>
    </RedaksiShell>
  )
}
