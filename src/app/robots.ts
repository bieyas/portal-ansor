import type { MetadataRoute } from 'next'

export default function robots(): MetadataRoute.Robots {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://ansorjombang.org'
  return {
    rules: {
      userAgent: '*',
      allow: '/',
      disallow: ['/admin/', '/redaksi/', '/api/'],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  }
}
