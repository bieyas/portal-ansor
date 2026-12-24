import type { Metadata } from 'next'
import Link from 'next/link'
import { Shield, BookOpen, Users, Scale } from 'lucide-react'
import { getOrganizationProfile } from '@/lib/cms'
import { PageHero } from '@/components/PageHero'
import { EditorialSidebar } from '@/components/EditorialSidebar'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Profil & Struktur PC GP Ansor Jombang',
  description:
    'Sejarah, visi misi, struktur kepengurusan, serta badan dan lembaga Pimpinan Cabang GP Ansor Kabupaten Jombang.',
}

const DEFAULT_LEMBAGA = [
  {
    icon: Shield,
    title: 'Satkorcab Banser Jombang',
    desc: 'Barisan Ansor Serbaguna yang bertugas dalam pengamanan kegiatan keagamaan, kebencanaan (Bagana), dan bela negara.',
  },
  {
    icon: BookOpen,
    title: 'MDS Rijalul Ansor',
    desc: 'Majelis Dzikir dan Sholawat untuk merawat amaliyah Aswaja, kajian kitab kuning, dan dakwah pemuda.',
  },
  {
    icon: Scale,
    title: 'LBH Ansor Jombang',
    desc: 'Lembaga Bantuan Hukum yang memberikan pendampingan dan literasi hukum bagi kader dan masyarakat.',
  },
  {
    icon: Users,
    title: 'Tim Media, Kaderisasi & Ekonomi',
    desc: 'Pengelolaan publikasi dakwah digital, tata kelola 21 PAC & 306 Ranting, serta penguatan jejaring usaha kader.',
  },
]

export default async function OrganizationProfilePage() {
  const profile = await getOrganizationProfile()

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8 space-y-8">
      <PageHero
        eyebrow={`Tentang Organisasi · Masa Khidmat ${profile.masaKhidmat}`}
        title="Profil PC GP Ansor Kabupaten Jombang"
        description="Pimpinan Cabang Gerakan Pemuda Ansor — Badan Otonom Nahdlatul Ulama di Kota Santri Jombang."
        breadcrumbs={[{ label: 'Profil & Struktur PC' }]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          {/* Sejarah & Visi Misi */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <section className="p-6 rounded-2xl bg-white border border-slate-200 shadow-2xs space-y-3">
              <h2 className="text-lg font-extrabold text-ansor-forest">Sejarah &amp; Khidmah</h2>
              <p className="text-sm text-slate-700 leading-relaxed">{profile.sejarah}</p>
            </section>

            <section className="p-6 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-3">
              <h2 className="text-lg font-extrabold text-ansor-forest">Visi &amp; Misi</h2>
              <p className="text-sm text-slate-700 leading-relaxed">{profile.visi}</p>
              <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1.5">
                {profile.misi.map((m, idx) => (
                  <li key={idx}>{m}</li>
                ))}
              </ul>
            </section>
          </div>

          {/* Susunan Pengurus Harian PC (Jika diisi via Global CMS) */}
          {profile.pengurusHarian.length > 0 && (
            <section className="space-y-4">
              <h2 className="text-xl font-extrabold text-ansor-forest">
                Susunan Pengurus Harian PC ({profile.masaKhidmat})
              </h2>
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xs">
                <table className="w-full text-sm text-left">
                  <thead className="bg-slate-50 text-xs uppercase text-slate-600 border-b border-slate-200">
                    <tr>
                      <th className="px-5 py-3">Jabatan</th>
                      <th className="px-5 py-3">Nama Pengurus</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {profile.pengurusHarian.map((p, i) => (
                      <tr key={i} className="hover:bg-emerald-50/40">
                        <td className="px-5 py-3 font-semibold text-ansor-forest">{p.jabatan}</td>
                        <td className="px-5 py-3 font-bold text-slate-900">{p.nama}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Badan & Lembaga */}
          <section className="space-y-4">
            <h2 className="text-xl font-extrabold text-ansor-forest">
              Perangkat, Badan &amp; Lembaga Organisasi
            </h2>
            {profile.lembaga.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {profile.lembaga.map((l, idx) => (
                  <div
                    key={idx}
                    className="p-5 rounded-2xl border border-slate-200 bg-white shadow-2xs space-y-1.5"
                  >
                    <h3 className="font-extrabold text-ansor-forest">{l.namaLembaga}</h3>
                    {l.pimpinan && (
                      <div className="text-xs font-bold text-ansor-emerald">
                        Pimpinan: {l.pimpinan}
                      </div>
                    )}
                    {l.deskripsi && (
                      <p className="text-xs text-slate-600 leading-relaxed">{l.deskripsi}</p>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {DEFAULT_LEMBAGA.map((item) => (
                  <div
                    key={item.title}
                    className="p-5 rounded-2xl border border-slate-200 bg-white shadow-2xs flex items-start gap-4"
                  >
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 text-ansor-primary flex items-center justify-center shrink-0">
                      <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="font-bold text-slate-900">{item.title}</h3>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </section>

          <div className="p-6 rounded-2xl bg-ansor-forest text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <h3 className="font-extrabold text-lg">
                Lihat Jaringan Wilayah Se-Kabupaten Jombang
              </h3>
              <p className="text-xs text-emerald-100/85 mt-1">
                Telusuri direktori lengkap 21 PAC Kecamatan dan 306 Ranting Desa/Kelurahan.
              </p>
            </div>
            <Link
              href="/organisasi/pac"
              className="px-5 py-2.5 rounded-xl bg-ansor-gold text-slate-950 font-extrabold text-xs hover:bg-amber-400 transition-colors shrink-0"
            >
              Buka Direktori PAC &amp; Ranting →
            </Link>
          </div>
        </div>

        <div className="lg:col-span-4">
          <EditorialSidebar />
        </div>
      </div>
    </div>
  )
}
