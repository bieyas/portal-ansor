import type { Metadata } from 'next'
import Link from 'next/link'
import { getCategories, getPostsByCategory } from '@/lib/cms'
import { ArticleCard } from '@/components/ArticleCard'
import { PageHero } from '@/components/PageHero'
import { EditorialSidebar } from '@/components/EditorialSidebar'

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
    <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8 space-y-8">
      <PageHero
        eyebrow="Kanal Rubrik"
        title={current?.name || category}
        description={
          current?.description ||
          'Indeks berita dan tulisan pilihan pada kanal rubrik PC GP Ansor Kabupaten Jombang.'
        }
        breadcrumbs={[{ label: current?.name || category }]}
      />

      {/* Navigasi Cepat Antar Rubrik */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {categories.map((cat) => {
          const active = cat.slug === category
          return (
            <Link
              key={cat.slug}
              href={`/kanal/${cat.slug}`}
              className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition-colors ${
                active
                  ? 'bg-ansor-forest text-white shadow-2xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-emerald-50 hover:text-ansor-forest'
              }`}
            >
              {cat.name}
            </Link>
          )
        })}
      </div>

      {/* Grid 2 Kolom Seragam */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8">
          {posts.length > 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white px-5 py-2 shadow-2xs">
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
                className="inline-block px-4 py-2 rounded-xl bg-ansor-primary text-white text-xs font-bold hover:bg-ansor-forest"
              >
                Kembali ke Beranda
              </Link>
            </div>
          )}
        </div>

        <div className="lg:col-span-4">
          <EditorialSidebar />
        </div>
      </div>
    </div>
  )
}
