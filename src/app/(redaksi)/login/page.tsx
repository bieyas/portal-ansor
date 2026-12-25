import type { Metadata } from 'next'
import Link from 'next/link'
import { Newspaper, Building2, ArrowRight, ArrowLeft, ShieldCheck } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Pilih Ruang Kerja — PC GP Ansor Jombang',
  description:
    'Portal akses masuk terpadu Ruang Redaksi (/redaksi) dan SIM Organisasi (/admin) PC GP Ansor Kabupaten Jombang.',
}

export default function LoginGatewayPage() {
  return (
    <div className="min-h-screen flex items-center justify-center p-4 sm:p-6 bg-gradient-to-br from-[#052617] via-[#083b24] to-[#0b4a2e] relative overflow-hidden">
      {/* Subtle geometric dot texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.45) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative w-full max-w-3xl space-y-8">
        {/* Header Brand */}
        <div className="text-center space-y-3">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-white p-2 flex items-center justify-center shadow-lg ring-4 ring-amber-400/30">
            <img
              src="/logo-ansor.png"
              alt="Logo PC GP Ansor Kabupaten Jombang"
              width={48}
              height={48}
              className="w-full h-full object-contain"
            />
          </div>
          <div className="space-y-1">
            <div className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-300">
              Portal Akses Terpadu
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              PC GP ANSOR <span className="text-emerald-300">JOMBANG</span>
            </h1>
            <p className="text-sm text-emerald-100/85 max-w-lg mx-auto">
              Silakan pilih ruang kerja yang ingin Anda tuju. Kedua layanan terhubung dengan satu
              akun (SSO).
            </p>
          </div>
        </div>

        {/* 2 Clickable Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* Card 1: Ruang Redaksi */}
          <Link
            href="/redaksi"
            className="group rounded-2xl bg-white p-7 border border-white/20 border-t-4 border-t-emerald-600 shadow-2xl hover:bg-emerald-50/90 hover:-translate-y-1 transition-all flex flex-col justify-between gap-6"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-ansor-primary border border-emerald-200 flex items-center justify-center group-hover:bg-ansor-primary group-hover:text-white transition-colors">
                <Newspaper className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-ansor-emerald">
                  Media &amp; Publikasi
                </div>
                <h2 className="text-xl font-extrabold text-ansor-forest group-hover:text-ansor-emerald transition-colors">
                  Ruang Redaksi
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Kelola berita cabang, kabar PAC/PR, Khutbah Jumat, pustaka media, agenda event,
                  dan antrean kurasi tulisan.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-ansor-primary">
              <span>Masuk ke /redaksi</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          {/* Card 2: SIM Organisasi */}
          <Link
            href="/admin"
            className="group rounded-2xl bg-white p-7 border border-white/20 border-t-4 border-t-ansor-gold shadow-2xl hover:bg-emerald-50/90 hover:-translate-y-1 transition-all flex flex-col justify-between gap-6"
          >
            <div className="space-y-4">
              <div className="w-12 h-12 rounded-xl bg-amber-50 text-amber-700 border border-amber-200 flex items-center justify-center group-hover:bg-ansor-gold group-hover:text-slate-950 transition-colors">
                <Building2 className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <div className="text-[11px] font-bold uppercase tracking-wider text-amber-700">
                  Manajemen Organisasi
                </div>
                <h2 className="text-xl font-extrabold text-ansor-forest group-hover:text-ansor-emerald transition-colors">
                  SIM Organisasi
                </h2>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Administrasi 21 PAC, 306 Ranting, data kader internal, arsip SK/dokumen, akun
                  pengurus, dan pengaturan sistem.
                </p>
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100 flex items-center justify-between text-xs font-bold text-ansor-forest">
              <span>Masuk ke /admin</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>

        {/* Footer Return Link */}
        <div className="flex flex-col items-center gap-2 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-100 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali ke Portal ansorjombang.org</span>
          </Link>
          <span className="inline-flex items-center gap-1 text-[11px] text-emerald-200/70">
            <ShieldCheck className="w-3 h-3" />
            Akses dibatasi sesuai peran &amp; tingkat organisasi (PC / PAC / PR)
          </span>
        </div>
      </div>
    </div>
  )
}
