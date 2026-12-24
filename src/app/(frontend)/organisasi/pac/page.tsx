import type { Metadata } from 'next'
import { getAllPacWithRanting } from '@/lib/cms'
import { PacDirectoryClient } from '@/components/PacDirectoryClient'
import { PageHero } from '@/components/PageHero'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Direktori 21 PAC & 306 Ranting',
  description:
    'Direktori resmi 21 Pimpinan Anak Cabang (PAC) Kecamatan dan 306 Pimpinan Ranting (302 Desa & 4 Kelurahan) GP Ansor se-Kabupaten Jombang.',
}

export default async function PacDirectoryPage() {
  const pacList = await getAllPacWithRanting()

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8 space-y-8">
      <PageHero
        eyebrow="Struktur Wilayah Organisasi"
        title="Direktori 21 PAC & 306 Ranting Kabupaten Jombang"
        description="Basis data lengkap Pimpinan Anak Cabang (tingkat kecamatan) dan Pimpinan Ranting (302 Desa & 4 Kelurahan) di bawah koordinasi PC GP Ansor Kabupaten Jombang."
        breadcrumbs={[
          { label: 'Organisasi', href: '/organisasi/profil' },
          { label: 'Direktori 21 PAC & Ranting' },
        ]}
      />

      <PacDirectoryClient pacList={pacList} />
    </div>
  )
}
