import type { Metadata } from 'next'
import Link from 'next/link'
import { Shield, BookOpen, Users, Scale } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Profil & Struktur PC GP Ansor Jombang',
  description:
    'Sejarah, visi misi, struktur kepengurusan, serta badan dan lembaga Pimpinan Cabang GP Ansor Kabupaten Jombang.',
}

export default function OrganizationProfilePage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-10">
      <div className="border-b-2 border-ansor-primary pb-4">
        <span className="text-xs font-bold uppercase tracking-wider text-ansor-emerald">
          Tentang Organisasi
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-ansor-forest mt-1">
          Profil PC GP Ansor Kabupaten Jombang
        </h1>
        <p className="text-sm text-slate-600 mt-1.5">
          Pimpinan Cabang Gerakan Pemuda Ansor — Badan Otonom Nahdlatul Ulama Kabupaten Jombang.
        </p>
      </div>

      {/* Sejarah & Visi Misi */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="p-6 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
          <h2 className="text-lg font-extrabold text-ansor-forest">Sejarah &amp; Khidmah</h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Gerakan Pemuda Ansor (GP Ansor) adalah badan otonom Nahdlatul Ulama yang berdiri sejak
            24 April 1934 (10 Muharram 1353 H). Di Kabupaten Jombang sebagai Kota Santri dan tanah
            kelahiran Nahdlatul Ulama, PC GP Ansor Jombang menggerakkan pengkaderan pemuda Islam
            Ahlussunnah wal Jamaah An-Nahdliyah secara terstruktur dari tingkat cabang, 21 PAC
            Kecamatan, hingga 306 Pimpinan Ranting di desa dan kelurahan.
          </p>
        </section>

        <section className="p-6 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-3">
          <h2 className="text-lg font-extrabold text-ansor-forest">Visi &amp; Misi</h2>
          <p className="text-sm text-slate-700 leading-relaxed">
            Mewujudkan kader muda Nahdlatul Ulama Jombang yang militan, berilmu, mandiri secara
            ekonomi, serta menjadi garda terdepan dalam menjaga akidah Ahlussunnah wal Jamaah
            An-Nahdliyah dan keutuhan NKRI.
          </p>
          <ul className="list-disc pl-5 text-sm text-slate-700 space-y-1">
            <li>Penguatan kaderisasi berjenjang (PKD, PKL, Diklatsar, Susbalan).</li>
            <li>Revitalisasi tradisi keislaman melalui MDS Rijalul Ansor.</li>
            <li>Pemberdayaan ekonomi dan transformasi digital organisasi.</li>
          </ul>
        </section>
      </div>

      {/* Badan & Lembaga */}
      <section className="space-y-4">
        <h2 className="text-xl font-extrabold text-ansor-forest">
          Perangkat, Badan &amp; Lembaga Organisasi
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {[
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
          ].map((item) => (
            <div
              key={item.title}
              className="p-5 rounded-xl border border-slate-200 bg-white flex items-start gap-4"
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
      </section>

      <div className="p-6 rounded-2xl bg-ansor-forest text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h3 className="font-extrabold text-lg">Lihat Jaringan Wilayah Se-Kabupaten Jombang</h3>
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
  )
}
