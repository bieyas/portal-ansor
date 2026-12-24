import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../payload.config'
import { SAMPLE_DOCUMENTS, SAMPLE_EVENTS, SAMPLE_POSTS } from '../lib/sample-data'

function paragraphsToLexical(paragraphs: string[]) {
  return {
    root: {
      type: 'root',
      format: '' as const,
      indent: 0,
      version: 1,
      direction: 'ltr' as const,
      children: paragraphs.map((text) => ({
        type: 'paragraph',
        format: '' as const,
        indent: 0,
        version: 1,
        direction: 'ltr' as const,
        textFormat: 0,
        textStyle: '',
        children: [
          {
            type: 'text',
            detail: 0,
            format: 0,
            mode: 'normal',
            style: '',
            text,
            version: 1,
          },
        ],
      })),
    },
  }
}

async function seedSampleContent() {
  console.log('📰 Memasukkan contoh Berita, Agenda, dan Dokumen ke CMS...')
  const payload = await getPayload({ config })

  // Ambil Super Admin sebagai author default
  const adminRes = await payload.find({
    collection: 'users',
    where: { role: { equals: 'super_admin' } },
    limit: 1,
  })
  const adminId = adminRes.docs[0]?.id

  // Peta slug -> id untuk categories dan pac
  const [catRes, pacRes] = await Promise.all([
    payload.find({ collection: 'categories', limit: 50 }),
    payload.find({ collection: 'pac', limit: 50 }),
  ])

  const catMap = new Map<string, number | string>()
  for (const c of catRes.docs) catMap.set(c.slug, c.id)

  const pacMap = new Map<string, number | string>()
  for (const p of pacRes.docs) pacMap.set(p.slug, p.id)

  // 1. Seed 6 Berita & Khutbah Contoh
  let postsAdded = 0
  for (const post of SAMPLE_POSTS) {
    const existing = await payload.find({
      collection: 'posts',
      where: { slug: { equals: post.slug } },
      limit: 1,
    })
    if (existing.docs.length > 0) continue

    const categoryId = catMap.get(post.category.slug) || catRes.docs[0]?.id
    if (!categoryId) continue

    const pacId = post.pac?.slug ? pacMap.get(post.pac.slug) : undefined

    await payload.create({
      collection: 'posts',
      data: {
        title: post.title,
        slug: post.slug,
        excerpt: post.excerpt,
        arabicOpening: post.arabicOpening || undefined,
        content: paragraphsToLexical(post.plainParagraphs || [post.excerpt]),
        category: categoryId as number,
        pac: pacId as number | undefined,
        status: 'published',
        publishedAt: post.publishedAt,
        isHeadline: post.isHeadline,
        isEditorsPick: post.isEditorsPick,
        views: post.views,
        author: adminId as number | undefined,
        editorName: post.editorName,
      },
    })
    postsAdded++
  }

  // 2. Seed Contoh Agenda Kaderisasi
  let eventsAdded = 0
  for (const ev of SAMPLE_EVENTS) {
    const existing = await payload.find({
      collection: 'events',
      where: { title: { equals: ev.title } },
      limit: 1,
    })
    if (existing.docs.length > 0) continue

    await payload.create({
      collection: 'events',
      data: {
        title: ev.title,
        jenis: ev.jenis as 'PKD' | 'PKL' | 'Diklatsar' | 'Rutinan MDSRA' | 'Umum',
        tanggalMulai: ev.tanggalMulai,
        lokasi: ev.lokasi,
        penyelenggara: ev.penyelenggara,
        deskripsi: ev.deskripsi,
      },
    })
    eventsAdded++
  }

  // 3. Seed Contoh Dokumen Unduhan
  let docsAdded = 0
  for (const doc of SAMPLE_DOCUMENTS) {
    const existing = await payload.find({
      collection: 'documents',
      where: { title: { equals: doc.title } },
      limit: 1,
    })
    if (existing.docs.length > 0) continue

    await payload.create({
      collection: 'documents',
      data: {
        title: doc.title,
        kategori: doc.kategori as
          | 'AD/ART'
          | 'PO & Regulasi'
          | 'Logo & Atribut'
          | 'Materi Kaderisasi',
        tahun: doc.tahun,
        deskripsi: doc.deskripsi,
      },
    })
    docsAdded++
  }

  console.log(
    `✅ Selesai! Ditambahkan: ${postsAdded} berita/khutbah, ${eventsAdded} agenda, ${docsAdded} dokumen.`,
  )
  process.exit(0)
}

seedSampleContent().catch((err) => {
  console.error('❌ Gagal seed konten contoh:', err)
  process.exit(1)
})
