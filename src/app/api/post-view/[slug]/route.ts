import { NextResponse } from 'next/server'
import { getPayload } from 'payload'
import config from '@payload-config'

export async function POST(
  _req: Request,
  context: { params: Promise<{ slug: string }> },
) {
  if (!process.env.DATABASE_URL) {
    return NextResponse.json({ ok: true, mode: 'sample' })
  }

  try {
    const { slug } = await context.params
    const payload = await getPayload({ config })
    const res = await payload.find({
      collection: 'posts',
      where: { slug: { equals: slug } },
      limit: 1,
      depth: 0,
    })

    const doc = res.docs[0]
    if (!doc) {
      return NextResponse.json({ ok: false }, { status: 404 })
    }

    await payload.update({
      collection: 'posts',
      id: doc.id,
      data: {
        views: (doc.views || 0) + 1,
      },
      overrideAccess: true,
    })

    return NextResponse.json({ ok: true })
  } catch {
    return NextResponse.json({ ok: false }, { status: 200 })
  }
}
