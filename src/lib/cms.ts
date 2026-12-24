import { getPayload } from 'payload'
import config from '@payload-config'
import {
  getStaticPacWithRanting,
  SAMPLE_CATEGORIES,
  SAMPLE_DOCUMENTS,
  SAMPLE_EVENTS,
  SAMPLE_POSTS,
  type PortalCategory,
  type PortalDocument,
  type PortalEvent,
  type PortalPac,
  type PortalPost,
} from './sample-data'

async function tryGetPayload() {
  if (!process.env.DATABASE_URL) {
    return null
  }
  try {
    return await getPayload({ config })
  } catch {
    return null
  }
}

function mapPayloadPost(doc: Record<string, unknown>): PortalPost {
  const categoryObj = (doc.category && typeof doc.category === 'object'
    ? doc.category
    : { name: 'Kabar Cabang', slug: 'kabar-cabang' }) as { name?: string; slug?: string }

  const pacObj =
    doc.pac && typeof doc.pac === 'object'
      ? (doc.pac as { name?: string; slug?: string })
      : null

  const authorObj =
    doc.author && typeof doc.author === 'object'
      ? (doc.author as { fullName?: string })
      : null

  const imageObj =
    doc.featuredImage && typeof doc.featuredImage === 'object'
      ? (doc.featuredImage as {
          url?: string
          sizes?: { card?: { url?: string }; og?: { url?: string } }
        })
      : null

  return {
    id: String(doc.id),
    title: String(doc.title || ''),
    slug: String(doc.slug || ''),
    excerpt: String(doc.excerpt || ''),
    category: {
      name: categoryObj.name || 'Kabar Cabang',
      slug: categoryObj.slug || 'kabar-cabang',
    },
    pac: pacObj?.name && pacObj?.slug ? { name: pacObj.name, slug: pacObj.slug } : null,
    featuredImageUrl: imageObj?.sizes?.card?.url || imageObj?.url || null,
    imageCaption: typeof doc.imageCaption === 'string' ? doc.imageCaption : null,
    arabicOpening: typeof doc.arabicOpening === 'string' ? doc.arabicOpening : null,
    content: doc.content,
    publishedAt: String(doc.publishedAt || doc.createdAt || new Date().toISOString()),
    views: Number(doc.views || 0),
    isHeadline: Boolean(doc.isHeadline),
    isEditorsPick: Boolean(doc.isEditorsPick),
    authorName: authorObj?.fullName || 'Kontributor Ansor Jombang',
    editorName: String(doc.editorName || 'Redaksi PC GP Ansor Jombang'),
  }
}

export async function getCategories(): Promise<PortalCategory[]> {
  const payload = await tryGetPayload()
  if (!payload) return SAMPLE_CATEGORIES

  try {
    const res = await payload.find({
      collection: 'categories',
      sort: 'order',
      limit: 50,
    })
    if (res.docs.length === 0) return SAMPLE_CATEGORIES
    return res.docs.map((d) => ({
      id: String(d.id),
      name: d.name,
      slug: d.slug,
      description: d.description || undefined,
      order: d.order ?? 10,
      showInNavbar: Boolean(d.showInNavbar),
    }))
  } catch {
    return SAMPLE_CATEGORIES
  }
}

export async function getPublishedPosts(limit = 20): Promise<PortalPost[]> {
  const payload = await tryGetPayload()
  if (!payload) return SAMPLE_POSTS.slice(0, limit)

  try {
    const res = await payload.find({
      collection: 'posts',
      where: { status: { equals: 'published' } },
      sort: '-publishedAt',
      depth: 2,
      limit,
    })
    if (res.docs.length === 0) return SAMPLE_POSTS.slice(0, limit)
    return res.docs.map((d) => mapPayloadPost(d as unknown as Record<string, unknown>))
  } catch {
    return SAMPLE_POSTS.slice(0, limit)
  }
}

export async function getPostsByCategory(categorySlug: string, limit = 20): Promise<PortalPost[]> {
  const all = await getPublishedPosts(50)
  return all.filter((p) => p.category.slug === categorySlug).slice(0, limit)
}

export async function getPostBySlug(slug: string): Promise<PortalPost | null> {
  const payload = await tryGetPayload()
  if (payload) {
    try {
      const res = await payload.find({
        collection: 'posts',
        where: {
          and: [{ slug: { equals: slug } }, { status: { equals: 'published' } }],
        },
        depth: 2,
        limit: 1,
      })
      if (res.docs.length > 0) {
        return mapPayloadPost(res.docs[0] as unknown as Record<string, unknown>)
      }
    } catch {
      // fallback below
    }
  }
  return SAMPLE_POSTS.find((p) => p.slug === slug) || null
}

export async function searchPosts(query: string): Promise<PortalPost[]> {
  const q = query.trim().toLowerCase()
  if (!q) return []
  const all = await getPublishedPosts(100)
  return all.filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.excerpt.toLowerCase().includes(q) ||
      p.category.name.toLowerCase().includes(q) ||
      (p.pac?.name.toLowerCase().includes(q) ?? false),
  )
}

export async function getAllPacWithRanting(): Promise<PortalPac[]> {
  const payload = await tryGetPayload()
  if (!payload) return getStaticPacWithRanting()

  try {
    const [pacRes, rantingRes] = await Promise.all([
      payload.find({ collection: 'pac', sort: 'kodeWilayah', limit: 30 }),
      payload.find({ collection: 'ranting', sort: 'kodeWilayah', limit: 400, depth: 0 }),
    ])

    if (pacRes.docs.length === 0) return getStaticPacWithRanting()

    return pacRes.docs.map((p) => {
      const children = rantingRes.docs
        .filter((r) => String(typeof r.pac === 'object' ? r.pac?.id : r.pac) === String(p.id))
        .map((r) => ({
          code: r.kodeWilayah,
          name: r.name,
          tipe: r.tipe as 'DESA' | 'KELURAHAN',
          ketua: r.ketua || undefined,
          sekretaris: r.sekretaris || undefined,
          statusSk: r.statusSk || 'Aktif',
          hasSk: Boolean(r.nomorSk),
        }))

      return {
        id: String(p.id),
        name: p.name,
        slug: p.slug,
        kodeWilayah: p.kodeWilayah,
        postalCode: p.postalCode || undefined,
        totalRanting: p.totalRanting || children.length,
        ketua: p.ketua || undefined,
        sekretaris: p.sekretaris || undefined,
        kasatkoryon: p.kasatkoryon || undefined,
        ketuaMdsra: p.ketuaMdsra || undefined,
        statusSk: p.statusSk || 'Aktif',
        nomorSk: p.nomorSk || undefined,
        skEndDate: p.skEndDate || undefined,
        alamatSekretariat: p.alamatSekretariat || undefined,
        hasContact: Boolean(p.whatsapp),
        instagram: p.instagram || undefined,
        jumlahKaderSiapps: p.jumlahKaderSiapps || 0,
        rantingList: children,
      }
    })
  } catch {
    return getStaticPacWithRanting()
  }
}

export async function getEvents(limit = 10): Promise<PortalEvent[]> {
  const payload = await tryGetPayload()
  if (!payload) return SAMPLE_EVENTS.slice(0, limit)

  try {
    const res = await payload.find({
      collection: 'events',
      sort: 'tanggalMulai',
      limit,
    })
    if (res.docs.length === 0) return SAMPLE_EVENTS.slice(0, limit)
    return res.docs.map((e) => ({
      id: String(e.id),
      title: e.title,
      jenis: e.jenis,
      tanggalMulai: e.tanggalMulai,
      tanggalSelesai: e.tanggalSelesai || null,
      lokasi: e.lokasi,
      penyelenggara: e.penyelenggara || 'PC GP Ansor Kabupaten Jombang',
      deskripsi: e.deskripsi || undefined,
      linkPendaftaran: e.linkPendaftaran || undefined,
    }))
  } catch {
    return SAMPLE_EVENTS.slice(0, limit)
  }
}

export async function getDocuments(limit = 30): Promise<PortalDocument[]> {
  const payload = await tryGetPayload()
  if (!payload) return SAMPLE_DOCUMENTS.slice(0, limit)

  try {
    const res = await payload.find({
      collection: 'documents',
      sort: '-tahun',
      depth: 1,
      limit,
    })
    if (res.docs.length === 0) return SAMPLE_DOCUMENTS.slice(0, limit)
    return res.docs.map((d) => {
      const fileObj = d.file && typeof d.file === 'object' ? (d.file as { url?: string }) : null
      return {
        id: String(d.id),
        title: d.title,
        kategori: d.kategori,
        tahun: d.tahun || 2026,
        deskripsi: d.deskripsi || undefined,
        downloadUrl: fileObj?.url || d.externalUrl || undefined,
      }
    })
  } catch {
    return SAMPLE_DOCUMENTS.slice(0, limit)
  }
}

export function formatTanggalId(iso: string): string {
  try {
    return new Intl.DateTimeFormat('id-ID', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'Asia/Jakarta',
    }).format(new Date(iso))
  } catch {
    return iso
  }
}


export interface PortalSiteSettings {
  siteName: string
  tagline: string
  alamatSekretariat: string
  emailRedaksi: string
  whatsappRedaksi?: string
  socialLinks: {
    instagram?: string
    facebook?: string
    youtube?: string
    tiktok?: string
  }
  siappsGateway: {
    playStoreUrl: string
    helpdeskUrl?: string
    panduanSingkat: string
  }
}

export interface PortalOrgProfile {
  masaKhidmat: string
  sejarah: string
  visi: string
  misi: string[]
  pengurusHarian: Array<{ jabatan: string; nama: string }>
  lembaga: Array<{ namaLembaga: string; pimpinan?: string; deskripsi?: string }>
}

const DEFAULT_SITE_SETTINGS: PortalSiteSettings = {
  siteName: 'PC GP Ansor Kabupaten Jombang',
  tagline:
    'Portal Berita, Khazanah Aswaja, dan Informasi Organisasi Pemuda Nahdlatul Ulama Jombang',
  alamatSekretariat: 'Gedung PCNU / Sekretariat PC GP Ansor Kabupaten Jombang, Jawa Timur',
  emailRedaksi: 'redaksi@ansorjombang.org',
  socialLinks: {},
  siappsGateway: {
    playStoreUrl: 'https://play.google.com/store/search?q=SIApps+GP+Ansor&c=apps',
    panduanSingkat:
      'Unduh aplikasi SIApps, daftar dengan NIK & nomor HP aktif, pilih menu Gabung Ansor, lalu konfirmasi verifikasi ke pengurus PAC setempat.',
  },
}

const DEFAULT_ORG_PROFILE: PortalOrgProfile = {
  masaKhidmat: '2026–2030',
  sejarah:
    'Gerakan Pemuda Ansor (GP Ansor) adalah badan otonom Nahdlatul Ulama yang berdiri sejak 24 April 1934 (10 Muharram 1353 H). Di Kabupaten Jombang sebagai Kota Santri dan tanah kelahiran Nahdlatul Ulama, PC GP Ansor Jombang menggerakkan pengkaderan pemuda Islam Ahlussunnah wal Jamaah An-Nahdliyah secara terstruktur dari tingkat cabang, 21 PAC Kecamatan, hingga 306 Pimpinan Ranting di desa dan kelurahan.',
  visi: 'Mewujudkan kader muda Nahdlatul Ulama Jombang yang militan, berilmu, mandiri secara ekonomi, serta menjadi garda terdepan menjaga akidah Ahlussunnah wal Jamaah An-Nahdliyah dan keutuhan NKRI.',
  misi: [
    'Penguatan kaderisasi berjenjang (PKD, PKL, Diklatsar, Susbalan) di seluruh kecamatan.',
    'Revitalisasi tradisi keislaman Ahlussunnah wal Jamaah melalui MDS Rijalul Ansor.',
    'Pemberdayaan ekonomi kader dan transformasi digital tata kelola organisasi.',
  ],
  pengurusHarian: [],
  lembaga: [],
}

export async function getSiteSettings(): Promise<PortalSiteSettings> {
  const payload = await tryGetPayload()
  if (!payload) return DEFAULT_SITE_SETTINGS

  try {
    const doc = await payload.findGlobal({ slug: 'site-settings' })
    return {
      siteName: doc.siteName || DEFAULT_SITE_SETTINGS.siteName,
      tagline: doc.tagline || DEFAULT_SITE_SETTINGS.tagline,
      alamatSekretariat: doc.alamatSekretariat || DEFAULT_SITE_SETTINGS.alamatSekretariat,
      emailRedaksi: doc.emailRedaksi || DEFAULT_SITE_SETTINGS.emailRedaksi,
      whatsappRedaksi: doc.whatsappRedaksi || undefined,
      socialLinks: {
        instagram: doc.socialLinks?.instagram || undefined,
        facebook: doc.socialLinks?.facebook || undefined,
        youtube: doc.socialLinks?.youtube || undefined,
        tiktok: doc.socialLinks?.tiktok || undefined,
      },
      siappsGateway: {
        playStoreUrl:
          doc.siappsGateway?.playStoreUrl || DEFAULT_SITE_SETTINGS.siappsGateway.playStoreUrl,
        helpdeskUrl: doc.siappsGateway?.helpdeskUrl || undefined,
        panduanSingkat:
          doc.siappsGateway?.panduanSingkat || DEFAULT_SITE_SETTINGS.siappsGateway.panduanSingkat,
      },
    }
  } catch {
    return DEFAULT_SITE_SETTINGS
  }
}

export async function getOrganizationProfile(): Promise<PortalOrgProfile> {
  const payload = await tryGetPayload()
  if (!payload) return DEFAULT_ORG_PROFILE

  try {
    const doc = await payload.findGlobal({ slug: 'organization-profile' })
    const misiList = Array.isArray(doc.misi)
      ? doc.misi.map((m) => m.poin).filter(Boolean)
      : []

    return {
      masaKhidmat: doc.masaKhidmat || DEFAULT_ORG_PROFILE.masaKhidmat,
      sejarah: doc.sejarah || DEFAULT_ORG_PROFILE.sejarah,
      visi: doc.visi || DEFAULT_ORG_PROFILE.visi,
      misi: misiList.length > 0 ? misiList : DEFAULT_ORG_PROFILE.misi,
      pengurusHarian: Array.isArray(doc.pengurusHarian)
        ? doc.pengurusHarian.map((p) => ({ jabatan: p.jabatan, nama: p.nama }))
        : [],
      lembaga: Array.isArray(doc.lembaga)
        ? doc.lembaga.map((l) => ({
            namaLembaga: l.namaLembaga,
            pimpinan: l.pimpinan || undefined,
            deskripsi: l.deskripsi || undefined,
          }))
        : [],
    }
  } catch {
    return DEFAULT_ORG_PROFILE
  }
}
