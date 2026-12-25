import Link from 'next/link'
import type { PortalCategory } from '@/lib/sample-data'
import type { PortalSiteSettings } from '@/lib/cms'

export function Footer({
  categories,
  settings,
}: {
  categories: PortalCategory[]
  settings: PortalSiteSettings
}) {
  const socials = [
    settings.socialLinks.instagram && { label: 'Instagram', url: settings.socialLinks.instagram },
    settings.socialLinks.facebook && { label: 'Facebook', url: settings.socialLinks.facebook },
    settings.socialLinks.youtube && { label: 'YouTube', url: settings.socialLinks.youtube },
    settings.socialLinks.tiktok && { label: 'TikTok', url: settings.socialLinks.tiktok },
  ].filter(Boolean) as Array<{ label: string; url: string }>

  return (
    <footer className="bg-ansor-forest text-emerald-100 mt-16 border-t-4 border-ansor-gold">
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="md:col-span-2 space-y-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-lg bg-white p-1 flex items-center justify-center shrink-0">
              <img
                src="/logo-ansor.png"
                alt="Logo PC GP Ansor Kabupaten Jombang"
                width={38}
                height={38}
                loading="lazy"
                className="w-full h-full object-contain"
              />
            </div>
            <div>
              <div className="text-lg font-extrabold text-white tracking-tight uppercase">
                {settings.siteName}
              </div>
              <div className="text-xs text-emerald-300">
                Pimpinan Cabang Gerakan Pemuda Ansor — Kota Santri Jombang
              </div>
            </div>
          </div>
          <p className="text-sm text-emerald-100/80 leading-relaxed max-w-lg">
            {settings.tagline}
          </p>
          <p className="text-xs text-emerald-200/75 leading-relaxed">
            Sekretariat: {settings.alamatSekretariat} · Email:{' '}
            <a
              href={`mailto:${settings.emailRedaksi}`}
              className="underline hover:text-white"
            >
              {settings.emailRedaksi}
            </a>
          </p>
          {socials.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold text-white transition-colors"
                >
                  {s.label}
                </a>
              ))}
            </div>
          )}
        </div>

        <div>
          <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3">
            Rubrik Utama
          </h3>
          <ul className="space-y-2 text-sm">
            {categories.slice(0, 6).map((cat) => (
              <li key={cat.slug}>
                <Link
                  href={`/kanal/${cat.slug}`}
                  className="text-emerald-100/80 hover:text-white transition-colors"
                >
                  {cat.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3">
            Organisasi &amp; Layanan
          </h3>
          <ul className="space-y-2 text-sm">
            <li>
              <Link href="/organisasi/profil" className="text-emerald-100/80 hover:text-white">
                Profil &amp; Struktur PC
              </Link>
            </li>
            <li>
              <Link href="/organisasi/pac" className="text-emerald-100/80 hover:text-white">
                Direktori 21 PAC &amp; 306 Ranting
              </Link>
            </li>
            <li>
              <Link href="/agenda" className="text-emerald-100/80 hover:text-white">
                Agenda Kaderisasi (PKD/Diklatsar)
              </Link>
            </li>
            <li>
              <Link href="/unduhan" className="text-emerald-100/80 hover:text-white">
                Pusat Unduhan AD/ART &amp; PO
              </Link>
            </li>
            <li>
              <Link href="/feed.xml" className="text-emerald-100/80 hover:text-white">
                RSS Feed Berita
              </Link>
            </li>
            <li>
              <Link href="/redaksi" className="text-amber-300 hover:text-amber-200 font-medium">
                Ruang Redaksi &amp; Kontributor
              </Link>
            </li>
            <li>
              <Link href="/admin" className="text-emerald-100/80 hover:text-white">
                SIM Organisasi (/admin)
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-emerald-800/80">
        <div className="max-w-7xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-emerald-200/70">
          <span>
            © {new Date().getFullYear()} {settings.siteName}. Seluruh hak cipta dilindungi.
          </span>
          <span>Dikelola oleh Tim Media &amp; Siber PC GP Ansor Jombang</span>
        </div>
      </div>
    </footer>
  )
}
