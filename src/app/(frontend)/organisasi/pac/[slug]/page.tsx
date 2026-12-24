import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, MapPin, Building2, Users } from 'lucide-react'
import { getAllPacWithRanting, getPublishedPosts } from '@/lib/cms'
import { ArticleCard } from '@/components/ArticleCard'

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
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8">
      <Link
        href="/organisasi/pac"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-ansor-emerald hover:underline"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Kembali ke Direktori 21 PAC
      </Link>

      {/* Header PAC */}
      <div className="rounded-2xl bg-gradient-to-br from-ansor-forest to-ansor-primary text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2">
          <div className="inline-flex items-center gap-2 text-xs font-semibold text-amber-300">
            <span>Kode Wilayah: {pac.kodeWilayah}</span>
            {pac.postalCode && <span>• Kode Pos {pac.postalCode}</span>}
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold">
            PAC GP Ansor Kecamatan {pac.name}
          </h1>
          <p className="text-sm text-emerald-100/90">
            Kabupaten Jombang · Status SK: <strong>{pac.statusSk}</strong>
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 shrink-0">
          <div className="px-4 py-3 rounded-xl bg-white/10 backdrop-blur-xs">
            <div className="text-xs text-emerald-200 flex items-center gap-1">
              <Building2 className="w-3.5 h-3.5" /> Ranting
            </div>
            <div className="text-2xl font-extrabold">{pac.rantingList.length}</div>
          </div>
          <div className="px-4 py-3 rounded-xl bg-white/10 backdrop-blur-xs">
            <div className="text-xs text-emerald-200 flex items-center gap-1">
              <Users className="w-3.5 h-3.5" /> Berita PAC
            </div>
            <div className="text-2xl font-extrabold">{pacPosts.length}</div>
          </div>
        </div>
      </div>

      {/* Info Pengurus PAC */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { label: 'Ketua PAC GP Ansor', value: pac.ketua || 'Dikelola via CMS /admin' },
          { label: 'Sekretaris PAC', value: pac.sekretaris || 'Dikelola via CMS /admin' },
          { label: 'Kasatkoryon Banser', value: pac.kasatkoryon || 'Dikelola via CMS /admin' },
          { label: 'Ketua MDS Rijalul Ansor', value: pac.ketuaMdsra || 'Dikelola via CMS /admin' },
        ].map((item) => (
          <div key={item.label} className="p-4 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-[11px] font-bold uppercase text-slate-500">{item.label}</div>
            <div className="text-sm font-bold text-slate-900 mt-1">{item.value}</div>
          </div>
        ))}
      </div>

      {/* Daftar Ranting di Kecamatan Ini */}
      <section className="space-y-4">
        <h2 className="text-lg font-extrabold text-ansor-forest flex items-center gap-2">
          <MapPin className="w-5 h-5 text-ansor-emerald" />
          Daftar {pac.rantingList.length} Pimpinan Ranting di Kecamatan {pac.name}
        </h2>
        <div className="overflow-x-auto rounded-xl border border-slate-200">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-xs uppercase text-slate-600 border-b border-slate-200">
              <tr>
                <th className="px-4 py-3 w-12">No</th>
                <th className="px-4 py-3">Kode Wilayah</th>
                <th className="px-4 py-3">Nama Desa / Kelurahan</th>
                <th className="px-4 py-3">Tipe</th>
                <th className="px-4 py-3">Status SK</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {pac.rantingList.map((r, i) => (
                <tr key={r.code} className="hover:bg-emerald-50/40">
                  <td className="px-4 py-2.5 text-slate-500">{i + 1}</td>
                  <td className="px-4 py-2.5 font-mono text-xs text-slate-600">{r.code}</td>
                  <td className="px-4 py-2.5 font-semibold text-slate-900">{r.name}</td>
                  <td className="px-4 py-2.5 text-xs">
                    <span
                      className={`px-2 py-0.5 rounded font-semibold ${
                        r.tipe === 'KELURAHAN'
                          ? 'bg-amber-100 text-amber-800'
                          : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      {r.tipe}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-xs">
                    <span className="px-2 py-0.5 rounded-full bg-emerald-50 text-ansor-emerald font-bold">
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
          <div className="max-w-4xl">
            {pacPosts.map((post) => (
              <ArticleCard key={post.id} post={post} variant="horizontal" />
            ))}
          </div>
        ) : (
          <div className="p-6 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-600">
            Belum ada berita yang ditautkan ke PAC {pac.name}. Kontributor PAC dapat mengirim
            liputan melalui panel <Link href="/admin" className="text-ansor-primary font-bold underline">Redaksi (/admin)</Link>.
          </div>
        )}
      </section>
    </div>
  )
}
