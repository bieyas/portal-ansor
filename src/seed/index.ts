import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../payload.config'
import wilayahData from '../data/wilayah-jombang.json'

interface VillageSeed {
  code: string
  name: string
  type: 'DESA' | 'KELURAHAN'
  postalCode?: string
}

interface DistrictSeed {
  code: string
  name: string
  postalCode?: string
  totalVillages: number
  villages: VillageSeed[]
}

const DEFAULT_CATEGORIES = [
  {
    name: 'Kabar Cabang',
    slug: 'kabar-cabang',
    description: 'Berita resmi kegiatan dan kebijakan PC GP Ansor Kabupaten Jombang.',
    order: 1,
    showInNavbar: true,
  },
  {
    name: 'PAC & Ranting',
    slug: 'pac-ranting',
    description: 'Liputan kegiatan dari 21 Pimpinan Anak Cabang dan 306 Ranting se-Kabupaten Jombang.',
    order: 2,
    showInNavbar: true,
  },
  {
    name: 'Banser',
    slug: 'banser',
    description: 'Informasi Satkorcab, Satkoryon, Diklatsar, dan pengabdian Barisan Ansor Serbaguna.',
    order: 3,
    showInNavbar: true,
  },
  {
    name: 'MDS Rijalul Ansor',
    slug: 'mds-rijalul-ansor',
    description: 'Majelis Dzikir dan Sholawat Rijalul Ansor, kajian kitab, serta tradisi Aswaja.',
    order: 4,
    showInNavbar: true,
  },
  {
    name: 'Aswaja',
    slug: 'aswaja',
    description: 'Kajian keislaman Ahlussunnah wal Jamaah An-Nahdliyah, fikih, dan amaliyah.',
    order: 5,
    showInNavbar: true,
  },
  {
    name: 'Khutbah',
    slug: 'khutbah',
    description: 'Kumpulan naskah Khutbah Jumat, Idul Fitri, dan Idul Adha.',
    order: 6,
    showInNavbar: true,
  },
  {
    name: 'Opini',
    slug: 'opini',
    description: 'Esai, gagasan, dan pemikiran kader muda NU Kabupaten Jombang.',
    order: 7,
    showInNavbar: true,
  },
  {
    name: 'Tokoh & Pesantren',
    slug: 'tokoh-pesantren',
    description: 'Biografi ulama, muassis NU, dan khazanah pesantren di Kota Santri Jombang.',
    order: 8,
    showInNavbar: false,
  },
]

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

async function seed() {
  console.log('🚀 Memulai proses seed Portal PC GP Ansor Kabupaten Jombang...')
  const payload = await getPayload({ config })

  // 1. Seed Super Admin
  const adminEmail = process.env.SEED_ADMIN_EMAIL || 'admin@ansorjombang.org'
  const adminPassword = process.env.SEED_ADMIN_PASSWORD || 'AnsorJombang2026!'
  const existingAdmin = await payload.find({
    collection: 'users',
    where: { email: { equals: adminEmail } },
    limit: 1,
  })

  if (existingAdmin.docs.length === 0) {
    await payload.create({
      collection: 'users',
      data: {
        email: adminEmail,
        password: adminPassword,
        fullName: 'Super Admin PC GP Ansor Jombang',
        role: 'super_admin',
        scopeLevel: 'pc',
        jabatan: 'Tim IT & Media PC GP Ansor Jombang',
      },
    })
    console.log(`✅ Akun Super Admin dibuat: ${adminEmail}`)
  } else {
    console.log(`ℹ️ Akun Super Admin sudah ada: ${adminEmail}`)
  }

  // 2. Seed Categories
  for (const cat of DEFAULT_CATEGORIES) {
    const existing = await payload.find({
      collection: 'categories',
      where: { slug: { equals: cat.slug } },
      limit: 1,
    })
    if (existing.docs.length === 0) {
      await payload.create({
        collection: 'categories',
        data: cat,
      })
    }
  }
  console.log(`✅ ${DEFAULT_CATEGORIES.length} rubrik utama berhasil dipastikan.`)

  // 3. Seed 21 PAC & 306 Ranting Kabupaten Jombang
  const districts = wilayahData as DistrictSeed[]
  let pacCount = 0
  let rantingCount = 0

  for (const dist of districts) {
    const pacSlug = slugify(dist.name)
    const existingPac = await payload.find({
      collection: 'pac',
      where: { kodeWilayah: { equals: dist.code } },
      limit: 1,
    })

    let pacId: string | number
    if (existingPac.docs.length === 0) {
      const created = await payload.create({
        collection: 'pac',
        data: {
          name: dist.name,
          slug: pacSlug,
          kodeWilayah: dist.code,
          postalCode: dist.postalCode || '',
          totalRanting: dist.totalVillages,
          statusSk: 'Aktif',
        },
      })
      pacId = created.id
      pacCount++
    } else {
      pacId = existingPac.docs[0].id
    }

    for (const village of dist.villages) {
      const existingRanting = await payload.find({
        collection: 'ranting',
        where: { kodeWilayah: { equals: village.code } },
        limit: 1,
      })
      if (existingRanting.docs.length === 0) {
        await payload.create({
          collection: 'ranting',
          data: {
            name: village.name,
            kodeWilayah: village.code,
            tipe: village.type,
            pac: pacId,
            statusSk: 'Aktif',
          },
        })
        rantingCount++
      }
    }
  }

  console.log(`✅ Seed wilayah selesai: ${pacCount} PAC baru, ${rantingCount} Ranting baru (Total referensi: ${districts.length} PAC).`)
  process.exit(0)
}

seed().catch((err) => {
  console.error('❌ Seed gagal:', err)
  process.exit(1)
})
