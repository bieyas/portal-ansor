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
          statusSk: r.statusSk || 'Aktif',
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
        alamatSekretariat: p.alamatSekretariat || undefined,
        whatsapp: p.whatsapp || undefined,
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
