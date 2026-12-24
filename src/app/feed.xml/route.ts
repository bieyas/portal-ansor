import { getPublishedPosts } from '@/lib/cms'

export const dynamic = 'force-dynamic'

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;')
}

export async function GET() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://ansorjombang.org'
  const posts = await getPublishedPosts(30)

  const itemsXml = posts
    .map((post) => {
      const link = `${siteUrl}/${post.category.slug}/${post.slug}`
      const pubDate = new Date(post.publishedAt).toUTCString()
      return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${escapeXml(link)}</link>
      <guid isPermaLink="true">${escapeXml(link)}</guid>
      <description>${escapeXml(post.excerpt)}</description>
      <category>${escapeXml(post.category.name)}</category>
      <pubDate>${pubDate}</pubDate>
    </item>`
    })
    .join('\n')

  const rssXml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>PC GP Ansor Kabupaten Jombang</title>
    <link>${escapeXml(siteUrl)}</link>
    <description>Portal Berita, Khazanah Aswaja, Khutbah Jumat, dan Informasi Organisasi PC GP Ansor Kabupaten Jombang.</description>
    <language>id-ID</language>
    <atom:link href="${escapeXml(siteUrl)}/feed.xml" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>`

  return new Response(rssXml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
      'Cache-Control': 'public, max-age=600, s-maxage=600',
    },
  })
}
