import Link from 'next/link'
import { Search, Menu, Clock, Smartphone, ShieldCheck } from 'lucide-react'
import type { PortalCategory } from '@/lib/sample-data'
import type { PrayerSchedule } from '@/lib/prayer-times'

interface HeaderProps {
  categories: PortalCategory[]
  prayerTimes: PrayerSchedule
  dates: { gregorian: string; hijri: string }
}

export function Header({ categories, prayerTimes, dates }: HeaderProps) {
  const navCategories = categories.filter((c) => c.showInNavbar)

  return (
    <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-xs">
      {/* Top Utility Bar: Tanggal & Jadwal Shalat Kab. Jombang */}
      <div className="bg-ansor-forest text-emerald-50 text-xs">
        <div className="max-w-7xl mx-auto px-4 py-1.5 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-medium">{dates.gregorian}</span>
            {dates.hijri && (
              <>
                <span className="text-emerald-400/70">•</span>
                <span className="text-emerald-200">{dates.hijri}</span>
              </>
            )}
          </div>

          <div className="hidden md:flex items-center gap-3 text-[11px]">
            <span className="inline-flex items-center gap-1 font-semibold text-amber-300">
              <Clock className="w-3.5 h-3.5" aria-hidden="true" />
              Jadwal Shalat {prayerTimes.lokasi}:
            </span>
            <span>Subuh <strong>{prayerTimes.subuh}</strong></span>
            <span>Dzuhur <strong>{prayerTimes.dzuhur}</strong></span>
            <span>Ashar <strong>{prayerTimes.ashar}</strong></span>
            <span>Maghrib <strong>{prayerTimes.maghrib}</strong></span>
            <span>Isya <strong>{prayerTimes.isya}</strong></span>
          </div>
        </div>
      </div>

      {/* Main Masthead */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <img
            src="/logo-ansor.png"
            alt="Logo PC GP Ansor Kabupaten Jombang"
            width={44}
            height={44}
            className="w-11 h-11 object-contain shrink-0"
          />
          <div className="leading-tight">
            <div className="text-lg sm:text-xl font-extrabold tracking-tight text-ansor-forest">
              ANSOR <span className="text-ansor-emerald">JOMBANG</span>
            </div>
            <div className="text-[11px] font-medium text-slate-500">
              PC Gerakan Pemuda Ansor Kabupaten Jombang
            </div>
          </div>
        </Link>

        {/* Search Form Desktop */}
        <form action="/cari" method="GET" className="hidden lg:flex items-center flex-1 max-w-md">
          <div className="relative w-full">
            <input
              type="search"
              name="q"
              placeholder="Cari berita, khutbah, atau PAC/Ranting..."
              className="w-full pl-4 pr-10 py-2 text-sm bg-slate-50 border border-slate-200 rounded-full focus:outline-none focus:ring-2 focus:ring-ansor-primary/30 focus:border-ansor-primary"
              aria-label="Cari berita atau khutbah"
            />
            <button
              type="submit"
              className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-slate-500 hover:text-ansor-primary"
              aria-label="Mulai pencarian"
            >
              <Search className="w-4 h-4" />
            </button>
          </div>
        </form>

        {/* Quick Action Buttons */}
        <div className="flex items-center gap-2">
          <Link
            href="/#siapps"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full bg-ansor-soft text-ansor-forest border border-emerald-200 hover:bg-emerald-100 transition-colors"
          >
            <Smartphone className="w-3.5 h-3.5" aria-hidden="true" />
            SIApps &amp; KTA
          </Link>
          <Link
            href="/admin"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
          >
            <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
            Redaksi
          </Link>

          {/* Mobile Menu Native Details */}
          <details className="lg:hidden relative">
            <summary className="list-none cursor-pointer p-2 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50">
              <Menu className="w-5 h-5" aria-label="Buka menu navigasi" />
            </summary>
            <div className="absolute right-0 mt-2 w-72 bg-white border border-slate-200 rounded-xl shadow-xl p-4 space-y-3 z-50">
              <form action="/cari" method="GET" className="relative">
                <input
                  type="search"
                  name="q"
                  placeholder="Cari berita / PAC..."
                  className="w-full pl-3 pr-9 py-2 text-sm bg-slate-50 border border-slate-200 rounded-lg"
                />
                <button type="submit" className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-500">
                  <Search className="w-4 h-4" />
                </button>
              </form>
              <div className="grid grid-cols-2 gap-1.5 text-sm">
                <Link href="/" className="px-2.5 py-1.5 rounded-md hover:bg-emerald-50 font-medium">
                  Beranda
                </Link>
                {navCategories.map((cat) => (
                  <Link
                    key={cat.slug}
                    href={`/kanal/${cat.slug}`}
                    className="px-2.5 py-1.5 rounded-md hover:bg-emerald-50 text-slate-700"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
              <div className="border-t border-slate-100 pt-2.5 grid grid-cols-2 gap-1.5 text-xs font-semibold text-ansor-forest">
                <Link href="/organisasi/pac" className="px-2.5 py-1.5 rounded-md bg-emerald-50">
                  21 PAC &amp; 306 Ranting
                </Link>
                <Link href="/agenda" className="px-2.5 py-1.5 rounded-md bg-slate-50">
                  Agenda Kaderisasi
                </Link>
                <Link href="/unduhan" className="px-2.5 py-1.5 rounded-md bg-slate-50">
                  Pusat Unduhan
                </Link>
                <Link href="/organisasi/profil" className="px-2.5 py-1.5 rounded-md bg-slate-50">
                  Profil PC
                </Link>
              </div>
            </div>
          </details>
        </div>
      </div>

      {/* Primary Rubric Navigation Bar ala nu.or.id */}
      <nav aria-label="Navigasi Rubrik Utama" className="bg-ansor-primary text-white">
        <div className="max-w-7xl mx-auto px-4 overflow-x-auto">
          <ul className="flex items-center gap-1 text-sm font-semibold whitespace-nowrap py-0.5">
            <li>
              <Link href="/" className="block px-3 py-2.5 hover:bg-white/10 transition-colors">
                Beranda
              </Link>
            </li>
            {navCategories.map((cat) => (
              <li key={cat.slug}>
                <Link
                  href={`/kanal/${cat.slug}`}
                  className="block px-3 py-2.5 hover:bg-white/10 transition-colors"
                >
                  {cat.name}
                </Link>
              </li>
            ))}
            <li className="border-l border-emerald-500/40 pl-1 ml-1">
              <Link
                href="/organisasi/pac"
                className="block px-3 py-2.5 text-amber-200 hover:bg-white/10 transition-colors"
              >
                21 PAC &amp; Ranting
              </Link>
            </li>
            <li>
              <Link href="/agenda" className="block px-3 py-2.5 hover:bg-white/10 transition-colors">
                Agenda
              </Link>
            </li>
            <li>
              <Link href="/unduhan" className="block px-3 py-2.5 hover:bg-white/10 transition-colors">
                Unduhan
              </Link>
            </li>
            <li>
              <Link
                href="/organisasi/profil"
                className="block px-3 py-2.5 hover:bg-white/10 transition-colors"
              >
                Profil PC
              </Link>
            </li>
          </ul>
        </div>
      </nav>
    </header>
  )
}
