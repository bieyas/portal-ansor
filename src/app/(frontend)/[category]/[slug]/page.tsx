import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ChevronRight, User, Calendar, MapPin } from 'lucide-react'
import { formatTanggalId, getPostBySlug, getPublishedPosts } from '@/lib/cms'
import { RichTextRenderer } from '@/components/RichTextRenderer'
import { ShareButtons } from '@/components/ShareButtons'
import { ArticleCard } from '@/components/ArticleCard'
import { ViewCounter } from '@/components/ViewCounter'

export const dynamic = 'force-dynamic'

type PageProps = {
  params: Promise<{ category: string; slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) return { title: 'Artikel Tidak Ditemukan' }

  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      type: 'article',
      title: post.title,
      description: post.excerpt,
      publishedTime: post.publishedAt,
      images: post.featuredImageUrl ? [{ url: post.featuredImageUrl }] : undefined,
    },
  }
}

export default async function ArticleDetailPage({ params }: PageProps) {
  const { slug } = await params
  const [post, allPosts] = await Promise.all([getPostBySlug(slug), getPublishedPosts(12)])

  if (!post) {
    notFound()
  }

  const relatedPosts = allPosts
    .filter((p) => p.id !== post.id && p.category.slug === post.category.slug)
    .slice(0, 4)

  const popularPosts = [...allPosts].sort((a, b) => b.views - a.views).slice(0, 5)
  const urlPath = `/${post.category.slug}/${post.slug}`

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    author: {
      '@type': 'Person',
      name: post.authorName,
    },
    publisher: {
      '@type': 'Organization',
      name: 'PC GP Ansor Kabupaten Jombang',
    },
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8">
      <ViewCounter slug={post.slug} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-xs text-slate-500 mb-5 flex-wrap">
        <Link href="/" className="hover:text-ansor-primary">
          Beranda
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <Link href={`/kanal/${post.category.slug}`} className="font-semibold text-ansor-emerald hover:underline">
          {post.category.name}
        </Link>
        <ChevronRight className="w-3.5 h-3.5" />
        <span className="text-slate-700 line-clamp-1">{post.title}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Main Article */}
        <article className="lg:col-span-8">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
              <Link
                href={`/kanal/${post.category.slug}`}
                className="px-3 py-1 rounded-full bg-ansor-soft text-ansor-forest border border-emerald-200"
              >
                {post.category.name}
              </Link>
              {post.pac && (
                <Link
                  href={`/organisasi/pac/${post.pac.slug}`}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-slate-100 text-slate-700 hover:bg-emerald-50"
                >
                  <MapPin className="w-3 h-3" />
                  PAC {post.pac.name}
                </Link>
              )}
            </div>

            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 leading-tight">
              {post.title}
            </h1>

            <p className="text-base sm:text-lg text-slate-600 leading-relaxed">{post.excerpt}</p>

            <div className="flex flex-wrap items-center justify-between gap-3 py-3 border-y border-slate-200 text-xs text-slate-600">
              <div className="flex flex-wrap items-center gap-4">
                <span className="inline-flex items-center gap-1.5 font-semibold text-slate-800">
                  <User className="w-3.5 h-3.5 text-ansor-emerald" />
                  {post.authorName}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  <time dateTime={post.publishedAt}>{formatTanggalId(post.publishedAt)}</time>
                </span>
              </div>
              <ShareButtons title={post.title} urlPath={urlPath} />
            </div>

            {/* Featured Image */}
            {post.featuredImageUrl && (
              <figure className="my-6">
                <img
                  src={post.featuredImageUrl}
                  alt={post.title}
                  fetchPriority="high"
                  className="w-full rounded-2xl object-cover max-h-[460px] border border-slate-200"
                />
                {post.imageCaption && (
                  <figcaption className="mt-2 text-xs text-slate-500 italic">
                    {post.imageCaption}
                  </figcaption>
                )}
              </figure>
            )}

            {/* Arabic Opening (Khutbah / Aswaja) */}
            {post.arabicOpening && (
              <div className="my-6 p-6 rounded-2xl bg-emerald-50/70 border border-emerald-200">
                <p className="arabic-text text-xl sm:text-2xl text-ansor-forest">
                  {post.arabicOpening}
                </p>
              </div>
            )}

            {/* Article Body */}
            <div className="text-base sm:text-[17px] mt-6">
              <RichTextRenderer content={post.content} plainParagraphs={post.plainParagraphs} />
            </div>

            {/* Editorial Credit */}
            <div className="mt-8 p-4 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-600 flex flex-wrap items-center justify-between gap-2">
              <div>
                <strong>Penulis:</strong> {post.authorName} · <strong>Editor:</strong> {post.editorName}
              </div>
              <ShareButtons title={post.title} urlPath={urlPath} />
            </div>
          </div>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <section className="mt-10 pt-8 border-t border-slate-200">
              <h2 className="text-lg font-extrabold text-ansor-forest mb-4">
                Artikel Terkait di {post.category.name}
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {relatedPosts.map((rp) => (
                  <ArticleCard key={rp.id} post={rp} variant="compact" />
                ))}
              </div>
            </section>
          )}
        </article>

        {/* Sidebar */}
        <aside className="lg:col-span-4 space-y-6">
          <div className="rounded-2xl border border-slate-200 bg-white p-5 sticky top-36">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-ansor-forest border-b border-slate-200 pb-3 mb-3">
              Berita Terpopuler
            </h2>
            <ol className="space-y-3">
              {popularPosts.map((p, idx) => (
                <li key={p.id} className="flex items-start gap-3">
                  <span className="w-6 h-6 rounded bg-emerald-50 text-ansor-forest font-bold text-xs flex items-center justify-center shrink-0">
                    {idx + 1}
                  </span>
                  <Link
                    href={`/${p.category.slug}/${p.slug}`}
                    className="text-sm font-bold text-slate-800 hover:text-ansor-primary leading-snug line-clamp-2"
                  >
                    {p.title}
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </aside>
      </div>
    </div>
  )
}
