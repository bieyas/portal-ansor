import React from 'react'
import Link from 'next/link'
import { ChevronRight } from 'lucide-react'

export interface BreadcrumbItem {
  label: string
  href?: string
}

interface PageHeroProps {
  eyebrow: string
  title: string
  description?: string
  breadcrumbs: BreadcrumbItem[]
  rightSlot?: React.ReactNode
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  rightSlot,
}: PageHeroProps) {
  return (
    <div className="space-y-4">
      {/* Breadcrumb Seragam */}
      <nav
        aria-label="Breadcrumb"
        className="flex items-center gap-1.5 text-xs text-slate-500 flex-wrap"
      >
        <Link href="/" className="hover:text-ansor-primary font-medium transition-colors">
          Beranda
        </Link>
        {breadcrumbs.map((item, idx) => (
          <React.Fragment key={`${item.label}-${idx}`}>
            <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
            {item.href ? (
              <Link
                href={item.href}
                className="font-semibold text-ansor-emerald hover:underline"
              >
                {item.label}
              </Link>
            ) : (
              <span className="text-slate-700 font-medium line-clamp-1">{item.label}</span>
            )}
          </React.Fragment>
        ))}
      </nav>

      {/* Banner Header Eksekutif Ansor Forest */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-ansor-forest via-ansor-primary to-emerald-800 text-white p-6 sm:p-8 shadow-xs border border-emerald-900/20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-12 -top-12 w-64 h-64 rounded-full bg-amber-400/15 blur-2xl"
        />
        <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-3xl">
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-amber-400/20 border border-amber-300/30 text-amber-200 text-[11px] font-extrabold uppercase tracking-wider">
              {eyebrow}
            </span>
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight leading-tight">
              {title}
            </h1>
            {description && (
              <p className="text-sm sm:text-base text-emerald-50/90 leading-relaxed">
                {description}
              </p>
            )}
          </div>
          {rightSlot && <div className="shrink-0">{rightSlot}</div>}
        </div>
      </div>
    </div>
  )
}
