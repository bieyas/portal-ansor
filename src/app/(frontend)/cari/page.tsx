import Link from 'next/link'
import { Search } from 'lucide-react'
import { getAllPacWithRanting, searchPosts } from '@/lib/cms'
import { ArticleCard } from '@/components/ArticleCard'
import { PageHero } from '@/components/PageHero'
import { EditorialSidebar } from '@/components/EditorialSidebar'

export const dynamic = 'force-dynamic'

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<{ q?: string }>
}) {
  const { q = '' } = await searchParams
  const query = q.trim()
  const [posts, pacList] = await Promise.all([
    query ? searchPosts(query) : Promise.resolve([]),
    query ? getAllPacWithRanting() : Promise.resolve([]),
  ])

  const matchingPac = query
    ? pacList.filter(
        (p) =>
          p.name.toLowerCase().includes(query.toLowerCase()) ||
          p.rantingList.some((r) => r.name.toLowerCase().includes(query.toLowerCase())),
      )
    : []

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8 space-y-8">
      <PageHero
        eyebrow="Pencarian Terpadu"
        title={query ? `Hasil Pencarian: "${query}"` : 'Pencarian Portal Ansor Jombang'}
        description="Temukan berita kegiatan cabang, naskah Khutbah Jumat, kajian Aswaja, serta direktori 21 PAC Kecamatan dan 306 Ranting."
        breadcrumbs={[{ label: 'Pencarian' }]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          <form
            action="/cari"
            method="GET"
            className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex gap-2"
          >
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                name="q"
                defaultValue={query}
                placeholder="Ketik kata kunci berita, khutbah, kecamatan, atau desa..."
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-ansor-primary/30"
              />
            </div>
            <button
              type="submit"
              className="px-5 py-2.5 rounded-xl bg-ansor-primary text-white text-sm font-bold hover:bg-ansor-forest transition-colors cursor-pointer"
            >
              Cari
            </button>
          </form>

          {query ? (
            <div className="space-y-8">
              {matchingPac.length > 0 && (
                <section className="p-5 rounded-2xl bg-emerald-50/60 border border-emerald-100 space-y-3">
                  <h2 className="text-xs font-extrabold uppercase tracking-wider text-ansor-forest">
                    Wilayah PAC / Ranting Cocok ({matchingPac.length})
                  </h2>
                  <div className="flex flex-wrap gap-2">
                    {matchingPac.map((pac) => (
                      <Link
                        key={pac.slug}
                        href={`/organisasi/pac/${pac.slug}`}
                        className="px-3.5 py-2 rounded-xl bg-white border border-emerald-200 text-xs font-bold text-ansor-forest hover:border-ansor-primary shadow-2xs"
                      >
                        PAC GP Ansor {pac.name} ({pac.totalRanting} Ranting) →
                      </Link>
                    ))}
                  </div>
                </section>
              )}

              <section className="space-y-3">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-ansor-emerald">
                  Hasil Berita &amp; Khazanah ({posts.length})
                </h2>
                {posts.length > 0 ? (
                  <div className="rounded-2xl border border-slate-200 bg-white px-5 py-2 shadow-2xs">
                    {posts.map((post) => (
                      <ArticleCard key={post.id} post={post} variant="horizontal" />
                    ))}
                  </div>
                ) : (
                  <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 text-center text-sm text-slate-500">
                    Tidak ditemukan artikel untuk kata kunci &ldquo;{query}&rdquo;.
                  </div>
                )}
              </section>
            </div>
          ) : (
            <div className="p-8 rounded-2xl bg-slate-50 border border-slate-200 text-center text-sm text-slate-600">
              Masukkan kata kunci pada kolom pencarian di atas untuk menelusuri arsip portal.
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
