import Link from 'next/link'
import { Flame, CalendarDays, MapPin, Smartphone } from 'lucide-react'
import {
  formatTanggalId,
  getEvents,
  getPublishedPosts,
  getSiteSettings,
} from '@/lib/cms'

export async function EditorialSidebar() {
  const [posts, events, settings] = await Promise.all([
    getPublishedPosts(12),
    getEvents(3),
    getSiteSettings(),
  ])

  const popularPosts = [...posts].sort((a, b) => b.views - a.views).slice(0, 5)

  return (
    <aside className="space-y-6">
      {/* Terpopuler */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
        <h2 className="text-sm font-extrabold uppercase tracking-wider text-ansor-forest flex items-center gap-1.5 border-b border-slate-200 pb-3 mb-3">
          <Flame className="w-4 h-4 text-amber-500" />
          Terpopuler
        </h2>
        <ol className="space-y-3.5">
          {popularPosts.map((post, idx) => (
            <li key={post.id} className="flex items-start gap-3">
              <span className="w-7 h-7 rounded-lg bg-emerald-50 text-ansor-forest font-extrabold text-sm flex items-center justify-center shrink-0">
                {idx + 1}
              </span>
              <div className="space-y-0.5 min-w-0">
                <Link
                  href={`/${post.category.slug}/${post.slug}`}
                  className="text-sm font-bold text-slate-900 hover:text-ansor-primary leading-snug line-clamp-2"
                >
                  {post.title}
                </Link>
                <div className="text-[11px] text-slate-500">{post.category.name}</div>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* Agenda Kaderisasi Terdekat */}
      <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-3">
          <h2 className="text-sm font-extrabold uppercase tracking-wider text-ansor-forest flex items-center gap-1.5">
            <CalendarDays className="w-4 h-4 text-ansor-emerald" />
            Agenda Terdekat
          </h2>
          <Link href="/agenda" className="text-xs font-semibold text-ansor-emerald hover:underline">
            Semua
          </Link>
        </div>
        <div className="space-y-3">
          {events.map((ev) => (
            <div
              key={ev.id}
              className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1"
            >
              <div className="flex items-center justify-between text-[11px]">
                <span className="px-2 py-0.5 rounded bg-emerald-100 text-ansor-forest font-bold">
                  {ev.jenis}
                </span>
                <span className="text-slate-500 font-medium">
                  {formatTanggalId(ev.tanggalMulai)}
                </span>
              </div>
              <h3 className="text-sm font-bold text-slate-900 leading-snug">{ev.title}</h3>
              <div className="text-xs text-slate-600 flex items-center gap-1">
                <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span className="truncate">{ev.lokasi}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Gateway SIApps */}
      <div className="rounded-2xl bg-gradient-to-br from-ansor-forest to-ansor-primary text-white p-6 space-y-3 shadow-xs">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-amber-300 text-[11px] font-bold">
          <Smartphone className="w-3.5 h-3.5" />
          Layanan Kader GP Ansor
        </div>
        <h2 className="text-base font-extrabold leading-snug">
          KTA Digital &amp; Pendataan Kader SIApps
        </h2>
        <p className="text-xs text-emerald-100/90 leading-relaxed">
          {settings.siappsGateway.panduanSingkat}
        </p>
        <div className="pt-1 flex flex-col gap-2">
          <a
            href={settings.siappsGateway.playStoreUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full text-center px-4 py-2.5 rounded-xl bg-ansor-gold text-slate-950 font-extrabold text-xs hover:bg-amber-400 transition-colors"
          >
            Unduh SIApps di Google Play
          </a>
          {settings.siappsGateway.helpdeskUrl ? (
            <a
              href={settings.siappsGateway.helpdeskUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full text-center px-4 py-2 rounded-xl bg-white/10 text-white font-semibold text-xs hover:bg-white/20 transition-colors"
            >
              Helpdesk SIApps Jombang
            </a>
          ) : (
            <Link
              href="/organisasi/pac"
              className="w-full text-center px-4 py-2 rounded-xl bg-white/10 text-white font-semibold text-xs hover:bg-white/20 transition-colors"
            >
              Kontak Verifikasi 21 PAC
            </Link>
          )}
        </div>
      </div>
    </aside>
  )
}
