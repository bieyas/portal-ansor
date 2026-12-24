import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { MapPin, Building2, Users } from 'lucide-react'
import { getAllPacWithRanting, getPublishedPosts } from '@/lib/cms'
import { ArticleCard } from '@/components/ArticleCard'
import { PageHero } from '@/components/PageHero'

export const dynamic = 'force-dynamic'

type PageProps = {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const pacList = await getAllPacWithRanting()
  const pac = pacList.find((p) => p.slug === slug)
  return {
    title: pac ? `PAC GP Ansor ${pac.name}` : 'PAC Tidak Ditemukan',
    description: pac
      ? `Profil, pengurus, daftar ${pac.rantingList.length} Pimpinan Ranting, dan berita kegiatan PAC GP Ansor Kecamatan ${pac.name}, Kabupaten Jombang.`
      : undefined,
  }
}

export default async function PacDetailPage({ params }: PageProps) {
  const { slug } = await params
  const [pacList, posts] = await Promise.all([getAllPacWithRanting(), getPublishedPosts(50)])
  const pac = pacList.find((p) => p.slug === slug)

  if (!pac) notFound()

  const pacPosts = posts.filter((p) => p.pac?.slug === pac.slug)

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8 space-y-8">
      <PageHero
        eyebrow={`Kode Wilayah ${pac.kodeWilayah}${pac.postalCode ? ` · Kode Pos ${pac.postalCode}` : ''}`}
        title={`PAC GP Ansor Kecamatan ${pac.name}`}
        description={`Pimpinan Anak Cabang Gerakan Pemuda Ansor Kecamatan ${pac.name}, Kabupaten Jombang · Status SK: ${pac.statusSk}.`}
        breadcrumbs={[
          { label: 'Direktori 21 PAC', href: '/organisasi/pac' },
          { label: `PAC ${pac.name}` },
        ]}
        rightSlot={
          <div className="grid grid-cols-2 gap-3">
            <div className="px-4 py-3 rounded-xl bg-white/12 border border-white/15 backdrop-blur-xs">
              <div className="text-xs text-emerald-200 flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5" /> Ranting
              </div>
              <div className="text-2xl font-extrabold">{pac.rantingList.length}</div>
            </div>
            <div className="px-4 py-3 rounded-xl bg-white/12 border border-white/15 backdrop-blur-xs">
              <div className="text-xs text-emerald-200 flex items-center gap-1">
                <Users className="w-3.5 h-3.5" /> Berita PAC
              </div>
              <div className="text-2xl font-extrabold">{pacPosts.length}</div>
            </div>
          </div>
        }
      />

      {/* Info Pengurus PAC */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Ketua PAC GP Ansor', value: pac.ketua || 'Terdata di organisasi' },
          { label: 'Sekretaris PAC', value: pac.sekretaris || 'Terdata di organisasi' },
          { label: 'Kasatkoryon Banser', value: pac.kasatkoryon || 'Terdata di organisasi' },
          { label: 'Ketua MDS Rijalul Ansor', value: pac.ketuaMdsra || 'Terdata di organisasi' },
        ].map((item) => (
          <div
            key={item.label}
            className="p-4 rounded-2xl bg-white border border-slate-200 shadow-2xs"
          >
            <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              {item.label}
            </div>
            <div className="text-sm font-bold text-slate-900 mt-1">{item.value}</div>
          </div>
        ))}
      </div>

      {/* Ringkasan Status SK & Privasi Data */}
      <div className="rounded-2xl bg-emerald-50/70 border border-emerald-200 p-4 flex flex-wrap items-center justify-between gap-3 text-xs text-ansor-forest">
        <div className="flex flex-wrap items-center gap-3">
          <span>
            <strong>Status SK:</strong>{' '}
            {pac.statusSk === 'Aktif' ? 'Aktif (Terdata di organisasi)' : 'Masa Proses / Pembaruan'}
          </span>
          <span className="text-emerald-300">•</span>
          <span>
            <strong>Kontak &amp; Arsip Dokumen:</strong>{' '}
            {pac.hasContact ? 'Terdata di organisasi (privat)' : 'Terdata di organisasi'}
          </span>
        </div>
        <span className="text-[11px] text-emerald-800/80">
          *Data sensitif (NIK, KTA, nomor telepon, &amp; berkas SK/Mandat) hanya dapat diakses pengurus berwenang di panel internal.
        </span>
      </div>

      {/* Daftar Ranting di Kecamatan Ini */}
      <section className="space-y-4">
        <h2 className="text-lg font-extrabold text-ansor-forest flex items-center gap-2">
          <MapPin className="w-5 h-5 text-ansor-emerald" />
          Daftar {pac.rantingList.length} Pimpinan Ranting di Kecamatan {pac.name}
        </h2>
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-2xs">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-xs uppercase text-slate-600 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3 w-12">No</th>
                <th className="px-4 py-3">Kode Wilayah</th>
                <th className="px-4 py-3">Nama Desa / Kelurahan</th>
                <th className="px-4 py-3">Ketua Ranting</th>
                <th className="px-4 py-3">Tipe</th>
                <th className="px-4 py-3">Status SK</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {pac.rantingList.map((r, i) => (
                <tr key={r.code} className="hover:bg-emerald-50/40 transition-colors">
                  <td className="px-4 py-2.5 text-slate-500">{i + 1}</td>
                  <td className="px-4 py-2.5 font-mono text-xs text-slate-600">{r.code}</td>
                  <td className="px-4 py-2.5 font-semibold text-slate-900">{r.name}</td>
                  <td className="px-4 py-2.5 text-xs text-slate-700">
                    {r.ketua || (r.statusSk === 'Aktif' ? 'Terdata di organisasi' : '—')}
                  </td>
                  <td className="px-4 py-2.5 text-xs">
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-bold ${
                        r.tipe === 'KELURAHAN'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {r.tipe === 'KELURAHAN' ? 'Kelurahan' : 'Desa'}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-xs">
                    <span
                      className={`px-2.5 py-0.5 rounded-full font-bold ${
                        r.statusSk === 'Aktif'
                          ? 'bg-emerald-50 text-ansor-emerald'
                          : r.statusSk === 'Proses'
                            ? 'bg-amber-50 text-amber-700'
                            : 'bg-slate-100 text-slate-600'
                      }`}
                    >
                      {r.statusSk}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Berita dari PAC Ini */}
      <section className="space-y-4">
        <h2 className="text-lg font-extrabold text-ansor-forest">
          Kabar &amp; Liputan dari PAC {pac.name}
        </h2>
        {pacPosts.length > 0 ? (
          <div className="rounded-2xl border border-slate-200 bg-white px-5 py-2 shadow-2xs max-w-4xl">
            {pacPosts.map((post) => (
              <ArticleCard key={post.id} post={post} variant="horizontal" />
            ))}
          </div>
        ) : (
          <div className="p-6 rounded-2xl bg-slate-50 border border-slate-200 text-sm text-slate-600">
            Belum ada berita yang ditautkan ke PAC {pac.name}. Kontributor PAC dapat mengirim
            liputan melalui panel{' '}
            <Link href="/admin" className="text-ansor-primary font-bold underline">
              Redaksi (/admin)
            </Link>
            .
          </div>
        )}
      </section>
    </div>
  )
}
