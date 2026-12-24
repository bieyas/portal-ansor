import Link from 'next/link'
import { formatTanggalId } from '@/lib/cms'
import type { PortalPost } from '@/lib/sample-data'

interface ArticleCardProps {
  post: PortalPost
  variant?: 'hero' | 'horizontal' | 'compact'
  isLcp?: boolean
}

export function ArticleCard({ post, variant = 'horizontal', isLcp = false }: ArticleCardProps) {
  const href = `/${post.category.slug}/${post.slug}`

  if (variant === 'hero') {
    return (
      <article className="group relative rounded-2xl overflow-hidden bg-ansor-forest text-white shadow-sm border border-emerald-900/20">
        <Link href={href} className="block">
          <div className="aspect-[16/9] w-full overflow-hidden bg-gradient-to-br from-ansor-forest via-ansor-primary to-emerald-800 relative">
            {post.featuredImageUrl ? (
              <img
                src={post.featuredImageUrl}
                alt={post.title}
                fetchPriority={isLcp ? 'high' : undefined}
                loading={isLcp ? undefined : 'lazy'}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center p-8 bg-[radial-gradient(circle_at_top_right,_rgba(200,150,46,0.28),_transparent_60%)]">
                <span className="text-emerald-200/30 font-extrabold text-5xl sm:text-6xl tracking-tight select-none">
                  ANSOR JOMBANG
                </span>
              </div>
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />
            <div className="absolute bottom-0 inset-x-0 p-5 sm:p-7 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold">
                <span className="px-2.5 py-0.5 rounded-full bg-ansor-gold text-slate-950 uppercase tracking-wide">
                  {post.category.name}
                </span>
                {post.pac && (
                  <span className="px-2.5 py-0.5 rounded-full bg-white/15 text-emerald-100 backdrop-blur-xs">
                    PAC {post.pac.name}
                  </span>
                )}
                <time dateTime={post.publishedAt} className="text-slate-200/90">
                  {formatTanggalId(post.publishedAt)}
                </time>
              </div>
              <h2 className="text-xl sm:text-2xl lg:text-3xl font-extrabold leading-snug text-white group-hover:text-emerald-200 transition-colors">
                {post.title}
              </h2>
              <p className="hidden sm:block text-sm text-slate-200/90 line-clamp-2 max-w-2xl">
                {post.excerpt}
              </p>
            </div>
          </div>
        </Link>
      </article>
    )
  }

  if (variant === 'compact') {
    return (
      <article className="group py-3 border-b border-slate-100 last:border-b-0">
        <Link href={href} className="block space-y-1">
          <div className="flex items-center gap-2 text-[11px] font-semibold text-ansor-emerald">
            <span>{post.category.name}</span>
            <span className="text-slate-300">•</span>
            <time dateTime={post.publishedAt} className="text-slate-500 font-normal">
              {formatTanggalId(post.publishedAt)}
            </time>
          </div>
          <h3 className="text-sm font-bold text-slate-900 leading-snug group-hover:text-ansor-primary transition-colors line-clamp-2">
            {post.title}
          </h3>
        </Link>
      </article>
    )
  }

  return (
    <article className="group py-4 border-b border-slate-100 last:border-b-0">
      <Link href={href} className="grid grid-cols-12 gap-4 items-start">
        <div className="col-span-4 sm:col-span-4 aspect-[16/10] rounded-xl overflow-hidden bg-gradient-to-br from-emerald-900 to-ansor-primary shrink-0">
          {post.featuredImageUrl ? (
            <img
              src={post.featuredImageUrl}
              alt={post.title}
              loading="lazy"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center px-2 text-center">
              <span className="text-[11px] font-bold tracking-wider uppercase text-emerald-100/70">
                {post.category.name}
              </span>
            </div>
          )}
        </div>
        <div className="col-span-8 sm:col-span-8 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="font-bold text-ansor-emerald">{post.category.name}</span>
            {post.pac && (
              <span className="px-2 py-0.5 rounded bg-emerald-50 text-ansor-forest text-[11px] font-medium">
                PAC {post.pac.name}
              </span>
            )}
            <time dateTime={post.publishedAt} className="text-slate-500">
              {formatTanggalId(post.publishedAt)}
            </time>
          </div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 leading-snug group-hover:text-ansor-primary transition-colors line-clamp-2">
            {post.title}
          </h3>
          <p className="hidden sm:block text-sm text-slate-600 line-clamp-2">{post.excerpt}</p>
        </div>
      </Link>
    </article>
  )
}
