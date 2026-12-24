import Link from 'next/link'
import { Search } from 'lucide-react'
import { getAllPacWithRanting, searchPosts } from '@/lib/cms'
import { ArticleCard } from '@/components/ArticleCard'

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
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      <div>
        <h1 className="text-2xl font-extrabold text-ansor-forest">Pencarian Portal</h1>
        <form action="/cari" method="GET" className="mt-4 flex gap-2">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              name="q"
              defaultValue={query}
              placeholder="Cari berita, khutbah, nama PAC kecamatan, atau desa ranting..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-ansor-primary/30"
            />
          </div>
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-ansor-primary text-white text-sm font-bold hover:bg-ansor-forest transition-colors cursor-pointer"
          >
            Cari
          </button>
        </form>
      </div>

      {query && (
        <div className="space-y-8">
          {matchingPac.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-sm font-extrabold uppercase tracking-wider text-ansor-emerald">
                Wilayah PAC / Ranting Cocok ({matchingPac.length})
              </h2>
              <div className="flex flex-wrap gap-2">
                {matchingPac.map((pac) => (
                  <Link
                    key={pac.slug}
                    href={`/organisasi/pac/${pac.slug}`}
                    className="px-3.5 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-bold text-ansor-forest hover:bg-emerald-100"
                  >
                    PAC GP Ansor {pac.name} ({pac.totalRanting} Ranting) →
                  </Link>
                ))}
              </div>
            </section>
          )}

          <section className="space-y-3">
            <h2 className="text-sm font-extrabold uppercase tracking-wider text-ansor-emerald">
              Hasil Berita &amp; Khazanah ({posts.length})
            </h2>
            {posts.length > 0 ? (
              <div>
                {posts.map((post) => (
                  <ArticleCard key={post.id} post={post} variant="horizontal" />
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500">
                Tidak ditemukan artikel untuk kata kunci &ldquo;{query}&rdquo;.
              </p>
            )}
          </section>
        </div>
      )}
    </div>
  )
}
