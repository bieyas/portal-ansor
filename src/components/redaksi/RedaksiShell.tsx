'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import {
  LayoutDashboard,
  Newspaper,
  CalendarDays,
  Image as ImageIcon,
  PenLine,
  Building2,
  ExternalLink,
  LogOut,
  ShieldCheck,
} from 'lucide-react'
import type { RedaksiSessionUser } from '@/lib/redaksi-auth'

export function RedaksiShell({
  user,
  pendingCount,
  children,
}: {
  user: RedaksiSessionUser
  pendingCount: number
  children: React.ReactNode
}) {
  const pathname = usePathname() || '/redaksi'
  const router = useRouter()

  const handleLogout = async () => {
    try {
      await fetch('/api/users/logout', { method: 'POST' })
    } catch {
      // ignore
    }
    router.push('/redaksi/login')
    router.refresh()
  }

  const navItems = [
    { href: '/redaksi', label: 'Ringkasan Redaksi', icon: LayoutDashboard, exact: true },
    {
      href: '/redaksi/berita',
      label: 'Berita & Khutbah',
      icon: Newspaper,
      badge: pendingCount > 0 ? pendingCount : undefined,
    },
    { href: '/redaksi/agenda', label: 'Agenda & Event', icon: CalendarDays },
    {
      href: '/admin/collections/media',
      label: 'Pustaka Media',
      icon: ImageIcon,
    },
  ]

  const isActive = (href: string, exact = false) =>
    exact ? pathname === href : pathname === href || pathname.startsWith(`${href}/`)

  const scopeSuffix =
    user.scopeLevel === 'pr' && user.rantingName
      ? ` · PR ${user.rantingName}`
      : user.scopeLevel === 'pac' && user.pacName
        ? ` · PAC ${user.pacName}`
        : ''

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Sidebar Hijau Forest Khusus Ruang Redaksi */}
      <aside className="lg:w-[264px] shrink-0 bg-gradient-to-b from-[#042214] via-[#073520] to-[#052918] text-emerald-50 flex flex-col lg:sticky lg:top-0 lg:h-screen border-r border-white/10">
        {/* Top Brand */}
        <div className="p-4 border-b border-white/10 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-white p-1 flex items-center justify-center shrink-0 ring-2 ring-amber-400/50">
            <img
              src="/logo-ansor.png"
              alt="Logo GP Ansor"
              width={32}
              height={32}
              className="w-full h-full object-contain"
            />
          </div>
          <div className="leading-tight min-w-0">
            <div className="font-extrabold text-sm tracking-tight text-white">
              RUANG <span className="text-emerald-300">REDAKSI</span>
            </div>
            <div className="text-[11px] text-emerald-200/75 truncate">
              Portal PC GP Ansor Jombang
            </div>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto" aria-label="Menu Ruang Redaksi">
          <Link
            href="/admin/collections/posts/create"
            className="mb-3 w-full inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-ansor-gold text-slate-950 font-extrabold text-xs hover:bg-amber-400 transition-colors shadow-xs"
          >
            <PenLine className="w-4 h-4" />
            <span>Tulis Berita Baru</span>
          </Link>

          <div className="px-2.5 pt-2 pb-1 text-[10px] font-bold uppercase tracking-widest text-emerald-300/70">
            Meja Redaksi
          </div>
          {navItems.map((item) => {
            const Icon = item.icon
            const active = isActive(item.href, item.exact)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-medium transition-all ${
                  active
                    ? 'bg-amber-400/20 text-amber-200 font-bold border-l-[3px] border-amber-400'
                    : 'text-emerald-50/85 hover:bg-white/10 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4 shrink-0" />
                <span className="flex-1 truncate">{item.label}</span>
                {item.badge && (
                  <span className="px-2 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-extrabold">
                    {item.badge}
                  </span>
                )}
              </Link>
            )
          })}

          {user.canAccessSimAdmin && (
            <>
              <div className="px-2.5 pt-5 pb-1 text-[10px] font-bold uppercase tracking-widest text-emerald-300/70">
                Pindah Ruang Kerja
              </div>
              <Link
                href="/admin"
                className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-sm font-semibold text-amber-200 bg-white/5 border border-amber-300/25 hover:bg-white/10 transition-colors"
              >
                <Building2 className="w-4 h-4 shrink-0" />
                <span className="truncate">SIM Organisasi (/admin)</span>
              </Link>
            </>
          )}
        </nav>

        {/* Bottom User & Actions */}
        <div className="p-3 border-t border-white/10 bg-black/20 space-y-2.5">
          <div className="px-2 py-1">
            <div className="text-xs font-bold text-white truncate">{user.fullName}</div>
            <div className="text-[11px] text-emerald-300 flex items-center gap-1 truncate">
              <ShieldCheck className="w-3 h-3 shrink-0" />
              <span>
                {user.roleLabel}
                {scopeSuffix}
              </span>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-1.5">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-emerald-500/15 border border-emerald-300/20 text-emerald-100 text-xs font-bold hover:bg-emerald-500/25 transition-colors"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>Portal</span>
            </a>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white/5 border border-white/15 text-red-200 text-xs font-bold hover:bg-red-500/25 hover:text-white transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Keluar</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 max-w-6xl w-full mx-auto">
        {children}
      </main>
    </div>
  )
}
