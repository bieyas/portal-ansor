import type { Metadata } from 'next'
import Link from 'next/link'
import { getCategories, getPostsByCategory } from '@/lib/cms'
import { ArticleCard } from '@/components/ArticleCard'

export const dynamic = 'force-dynamic'

type PageProps = {
  params: Promise<{ category: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { category } = await params
  const categories = await getCategories()
  const found = categories.find((c) => c.slug === category)
  return {
    title: found ? `Rubrik ${found.name}` : `Kanal ${category}`,
    description: found?.description,
  }
}

export default async function CategoryPage({ params }: PageProps) {
  const { category } = await params
  const [categories, posts] = await Promise.all([
    getCategories(),
    getPostsByCategory(category, 30),
  ])
  const current = categories.find((c) => c.slug === category)

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
      <div className="border-b-2 border-ansor-primary pb-4">
        <span className="text-xs font-bold uppercase tracking-wider text-ansor-emerald">
          Kanal Rubrik
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-ansor-forest mt-1">
          {current?.name || category}
        </h1>
        {current?.description && (
          <p className="text-sm text-slate-600 mt-1.5 max-w-2xl">{current.description}</p>
        )}
      </div>

      {posts.length > 0 ? (
        <div className="max-w-4xl">
          {posts.map((post) => (
            <ArticleCard key={post.id} post={post} variant="horizontal" />
          ))}
        </div>
      ) : (
        <div className="p-10 rounded-2xl bg-slate-50 border border-slate-200 text-center space-y-3">
          <p className="text-slate-600 text-sm">
            Belum ada artikel yang diterbitkan pada rubrik ini.
          </p>
          <Link
            href="/"
            className="inline-block px-4 py-2 rounded-lg bg-ansor-primary text-white text-xs font-bold"
          >
            Kembali ke Beranda
          </Link>
        </div>
      )}
    </div>
  )
}
