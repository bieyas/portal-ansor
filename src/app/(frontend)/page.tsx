import Link from 'next/link'
import {
  Flame,
  Sparkles,
  CalendarDays,
  MapPin,
  Smartphone,
  BookOpen,
  ArrowRight,
  Building2,
} from 'lucide-react'
import {
  formatTanggalId,
  getAllPacWithRanting,
  getEvents,
  getPublishedPosts,
  getSiteSettings,
} from '@/lib/cms'
import { ArticleCard } from '@/components/ArticleCard'

export const dynamic = 'force-dynamic'

export default async function HomePage() {
  const [posts, events, pacList, settings] = await Promise.all([
    getPublishedPosts(20),
    getEvents(4),
    getAllPacWithRanting(),
    getSiteSettings(),
  ])

  const heroPost = posts.find((p) => p.isHeadline) || posts[0]
  const secondaryHeadlines = posts
    .filter((p) => p.id !== heroPost?.id)
    .slice(0, 3)

  const latestPosts = posts.filter((p) => p.id !== heroPost?.id).slice(0, 6)
  const popularPosts = [...posts].sort((a, b) => b.views - a.views).slice(0, 5)
  const editorsPicks = posts.filter((p) => p.isEditorsPick).slice(0, 4)
  const khutbahPosts = posts.filter(
    (p) => p.category.slug === 'khutbah' || p.category.slug === 'aswaja' || p.category.slug === 'opini',
  )

  const totalRanting = pacList.reduce((acc, p) => acc + p.rantingList.length, 0)

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8 space-y-10">
      {/* HERO SECTION ala nu.or.id */}
      {heroPost && (
        <section aria-label="Berita Utama" className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8">
            <ArticleCard post={heroPost} variant="hero" isLcp />
          </div>
          <div className="lg:col-span-4 bg-slate-50 rounded-2xl border border-slate-200 p-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-2">
                <h2 className="text-sm font-extrabold uppercase tracking-wider text-ansor-forest flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-ansor-gold" />
                  Sorotan Terkini
                </h2>
                <Link
                  href="/kanal/kabar-cabang"
                  className="text-xs font-semibold text-ansor-emerald hover:underline"
                >
                  Indeks
                </Link>
              </div>
              <div>
                {secondaryHeadlines.map((post) => (
                  <ArticleCard key={post.id} post={post} variant="compact" />
                ))}
              </div>
            </div>
            <Link
              href="/organisasi/pac"
              className="mt-4 flex items-center justify-between px-4 py-3 rounded-xl bg-ansor-forest text-white text-xs font-bold hover:bg-ansor-primary transition-colors"
            >
              <span className="inline-flex items-center gap-2">
                <Building2 className="w-4 h-4 text-amber-300" />
                Direktori {pacList.length} PAC &amp; {totalRanting} Ranting Jombang
              </span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      )}

      {/* MAIN 2-COLUMN EDITORIAL GRID */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* KOLOM KIRI (70% / 8 col): Berita Terkini + Khazanah & Khutbah */}
        <div className="lg:col-span-8 space-y-10">
          {/* Berita Terkini */}
          <section aria-labelledby="heading-terkini">
            <div className="flex items-center justify-between border-b-2 border-ansor-primary pb-2.5 mb-2">
              <h2
                id="heading-terkini"
                className="text-lg font-extrabold uppercase tracking-tight text-ansor-forest"
              >
                Berita Terkini
              </h2>
              <Link
                href="/kanal/kabar-cabang"
                className="text-xs font-bold text-ansor-emerald hover:underline inline-flex items-center gap-1"
              >
                Lihat Semua <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
            <div>
              {latestPosts.map((post) => (
                <ArticleCard key={post.id} post={post} variant="horizontal" />
              ))}
            </div>
          </section>

          {/* Blok Khutbah, Aswaja & Opini */}
          <section
            aria-labelledby="heading-khazanah"
            className="rounded-2xl bg-emerald-50/70 border border-emerald-100 p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h2
                id="heading-khazanah"
                className="text-lg font-extrabold text-ansor-forest flex items-center gap-2"
              >
                <BookOpen className="w-5 h-5 text-ansor-emerald" />
                Khutbah, Aswaja &amp; Opini Kader
              </h2>
              <Link
                href="/kanal/khutbah"
                className="text-xs font-bold text-ansor-emerald hover:underline"
              >
                Arsip Khutbah →
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {khutbahPosts.slice(0, 4).map((post) => (
                <Link
                  key={post.id}
                  href={`/${post.category.slug}/${post.slug}`}
                  className="block p-4 rounded-xl bg-white border border-emerald-100 hover:border-ansor-primary transition-colors space-y-2"
                >
                  <span className="inline-block px-2 py-0.5 rounded bg-emerald-50 text-ansor-emerald text-[11px] font-bold">
                    {post.category.name}
                  </span>
                  <h3 className="text-sm font-bold text-slate-900 leading-snug line-clamp-2">
                    {post.title}
                  </h3>
                  <p className="text-xs text-slate-600 line-clamp-2">{post.excerpt}</p>
                </Link>
              ))}
            </div>
          </section>

          {/* Ringkasan Jaringan 21 PAC Kecamatan */}
          <section aria-labelledby="heading-pac">
            <div className="flex items-center justify-between border-b border-slate-200 pb-2.5 mb-4">
              <h2 id="heading-pac" className="text-lg font-extrabold text-ansor-forest">
                Jaringan 21 PAC Kecamatan se-Kabupaten Jombang
              </h2>
              <Link
                href="/organisasi/pac"
                className="text-xs font-bold text-ansor-emerald hover:underline"
              >
                Buka Direktori Lengkap →
              </Link>
            </div>
            <div className="flex flex-wrap gap-2">
              {pacList.map((pac) => (
                <Link
                  key={pac.slug}
                  href={`/organisasi/pac/${pac.slug}`}
                  className="px-3 py-1.5 rounded-full text-xs font-semibold bg-slate-50 border border-slate-200 text-slate-700 hover:bg-ansor-primary hover:text-white hover:border-ansor-primary transition-colors"
                >
                  {pac.name} ({pac.totalRanting})
                </Link>
              ))}
            </div>
          </section>
        </div>

        {/* SIDEBAR KANAN (30% / 4 col): Terpopuler, Pilihan Editor, Agenda, Gateway SIApps */}
        <aside className="lg:col-span-4 space-y-8">
          {/* Terpopuler */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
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
                  <div className="space-y-0.5">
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

          {/* Pilihan Editor */}
          <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-5">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-ansor-forest flex items-center gap-1.5 border-b border-slate-200 pb-3 mb-2">
              <Sparkles className="w-4 h-4 text-ansor-emerald" />
              Pilihan Editor
            </h2>
            <div>
              {editorsPicks.map((post) => (
                <ArticleCard key={post.id} post={post} variant="compact" />
              ))}
            </div>
          </div>

          {/* Agenda Kaderisasi Terdekat */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 mb-3">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-ansor-forest flex items-center gap-1.5">
                <CalendarDays className="w-4 h-4 text-ansor-emerald" />
                Agenda Kaderisasi
              </h2>
              <Link href="/agenda" className="text-xs font-semibold text-ansor-emerald hover:underline">
                Semua
              </Link>
            </div>
            <div className="space-y-3">
              {events.map((ev) => (
                <div key={ev.id} className="p-3 rounded-xl bg-slate-50 border border-slate-100 space-y-1">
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

          {/* Gateway SIApps & KTA Digital */}
          <div
            id="siapps"
            className="rounded-2xl bg-gradient-to-br from-ansor-forest to-ansor-primary text-white p-6 space-y-3 shadow-sm"
          >
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/15 text-amber-300 text-[11px] font-bold">
              <Smartphone className="w-3.5 h-3.5" />
              Layanan Resmi Kader GP Ansor
            </div>
            <h2 className="text-lg font-extrabold leading-snug">
              Daftar KTA Digital &amp; Pendataan Kader melalui SIApps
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
                  Cari Kontak Verifikasi PAC Jombang
                </Link>
              )}
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
