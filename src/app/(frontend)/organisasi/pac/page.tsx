import type { Metadata } from 'next'
import { getAllPacWithRanting } from '@/lib/cms'
import { PacDirectoryClient } from '@/components/PacDirectoryClient'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Direktori 21 PAC & 306 Ranting',
  description:
    'Direktori resmi 21 Pimpinan Anak Cabang (PAC) Kecamatan dan 306 Pimpinan Ranting (302 Desa & 4 Kelurahan) GP Ansor se-Kabupaten Jombang.',
}

export default async function PacDirectoryPage() {
  const pacList = await getAllPacWithRanting()

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      <div className="border-b-2 border-ansor-primary pb-4">
        <span className="text-xs font-bold uppercase tracking-wider text-ansor-emerald">
          Struktur Wilayah Organisasi
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-ansor-forest mt-1">
          Direktori 21 PAC &amp; 306 Ranting Kabupaten Jombang
        </h1>
        <p className="text-sm text-slate-600 mt-1.5 max-w-3xl">
          Data lengkap Pimpinan Anak Cabang (tingkat kecamatan) dan Pimpinan Ranting (302 Desa &amp; 4
          Kelurahan) di bawah koordinasi PC GP Ansor Kabupaten Jombang.
        </p>
      </div>

      <PacDirectoryClient pacList={pacList} />
    </div>
  )
}
