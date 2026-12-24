'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useNav } from '@payloadcms/ui'
import {
  LayoutDashboard,
  Newspaper,
  FolderKanban,
  Tags,
  Image as ImageIcon,
  Building2,
  MapPin,
  CalendarDays,
  FileDown,
  Award,
  Users,
  UserCheck,
  FolderLock,
  Settings,
  RefreshCw,
  ChevronDown,
  ExternalLink,
  LogOut,
  PanelLeftClose,
} from 'lucide-react'

interface AdminNavClientProps {
  role: string
  canUpdateSystem: boolean
  canEditSiteSettings: boolean
  pendingReviewCount: number
  allowedCollections: string[]
  allowedGlobals: string[]
}

interface NavItemDef {
  id: string
  label: string
  href: string
  icon: React.ComponentType<{ size?: number; className?: string }>
  badge?: number
  exact?: boolean
}

interface NavGroupDef {
  key: string
  title: string
  items: NavItemDef[]
}

export function AdminNavClient({
  role,
  canUpdateSystem,
  canEditSiteSettings,
  pendingReviewCount,
  allowedCollections,
  allowedGlobals,
}: AdminNavClientProps) {
  const pathname = usePathname() || '/admin'
  const { hydrated, navOpen, navRef, shouldAnimate, setNavOpen } = useNav()

  const [openGroups, setOpenGroups] = useState<Record<string, boolean>>({
    content: true,
    org: true,
    admin: true,
  })

  const toggleGroup = (key: string) => {
    setOpenGroups((prev) => ({ ...prev, [key]: !prev[key] }))
  }

  const hasCol = (slug: string) => allowedCollections.includes(slug)
  const hasGlob = (slug: string) => allowedGlobals.includes(slug)

  const groups: NavGroupDef[] = [
    {
      key: 'content',
      title: 'Konten & Media',
      items: [
        hasCol('posts') && {
          id: 'nav-posts',
          label: 'Berita & Khazanah',
          href: '/admin/collections/posts',
          icon: Newspaper,
          badge: pendingReviewCount > 0 ? pendingReviewCount : undefined,
        },
        hasCol('categories') && {
          id: 'nav-categories',
          label: 'Rubrik & Kategori',
          href: '/admin/collections/categories',
          icon: FolderKanban,
        },
        hasCol('tags') && {
          id: 'nav-tags',
          label: 'Tag Topik',
          href: '/admin/collections/tags',
          icon: Tags,
        },
        hasCol('media') && {
          id: 'nav-media',
          label: 'Pustaka Media',
          href: '/admin/collections/media',
          icon: ImageIcon,
        },
      ].filter(Boolean) as NavItemDef[],
    },
    {
      key: 'org',
      title: 'Organisasi & Wilayah',
      items: [
        hasCol('pac') && {
          id: 'nav-pac',
          label: 'Direktori 21 PAC',
          href: '/admin/collections/pac',
          icon: Building2,
        },
        hasCol('ranting') && {
          id: 'nav-ranting',
          label: 'Direktori 306 Ranting',
          href: '/admin/collections/ranting',
          icon: MapPin,
        },
        hasCol('kader') &&
          (role === 'super_admin' || role === 'admin') && {
            id: 'nav-kader',
            label: 'Data Kader Internal',
            href: '/admin/collections/kader',
            icon: UserCheck,
          },
        hasCol('org-archives') &&
          (role === 'super_admin' || role === 'admin') && {
            id: 'nav-org-archives',
            label: 'Arsip Dokumen Internal',
            href: '/admin/collections/org-archives',
            icon: FolderLock,
          },
        hasCol('events') && {
          id: 'nav-events',
          label: 'Agenda & Kaderisasi',
          href: '/admin/collections/events',
          icon: CalendarDays,
        },
        hasCol('documents') && {
          id: 'nav-documents',
          label: 'Pusat Unduhan',
          href: '/admin/collections/documents',
          icon: FileDown,
        },
        hasGlob('organization-profile') && {
          id: 'nav-global-organization-profile',
          label: 'Profil & Struktur PC',
          href: '/admin/globals/organization-profile',
          icon: Award,
        },
      ].filter(Boolean) as NavItemDef[],
    },
    {
      key: 'admin',
      title: 'Administrasi',
      items: [
        hasCol('users') && {
          id: 'nav-users',
          label: 'Pengguna & Redaksi',
          href: '/admin/collections/users',
          icon: Users,
        },
        hasGlob('site-settings') &&
          canEditSiteSettings && {
            id: 'nav-global-site-settings',
            label: 'Pengaturan & SIApps',
            href: '/admin/globals/site-settings',
            icon: Settings,
          },
        canUpdateSystem && {
          id: 'nav-system-update',
          label: 'Update Sistem',
          href: '/admin/system-update',
          icon: RefreshCw,
        },
      ].filter(Boolean) as NavItemDef[],
    },
  ].filter((g) => g.items.length > 0)

  const isItemActive = (href: string, exact = false) => {
    if (exact) {
      return pathname === href || pathname === `${href}/`
    }
    return pathname === href || pathname.startsWith(`${href}/`)
  }

  const handleMobileAutoClose = () => {
    if (typeof window !== 'undefined' && window.innerWidth < 1024) {
      setNavOpen(false)
    }
  }

  const asideClasses = [
    'nav',
    'ansor-exec-nav',
    navOpen && 'nav--nav-open',
    shouldAnimate && 'nav--nav-animate',
    hydrated && 'nav--nav-hydrated',
  ]
    .filter(Boolean)
    .join(' ')

  const isDashboardActive = isItemActive('/admin', true)

  return (
    <aside className={asideClasses} inert={!navOpen ? true : undefined}>
      <div className="nav__scroll ansor-exec-nav__shell" ref={navRef}>
        {/* ZONA 1: Sticky Top Brand Lockup */}
        <div className="ansor-exec-nav__top">
          <Link
            href="/admin"
            onClick={handleMobileAutoClose}
            className="ansor-exec-nav__brand"
          >
            <div className="ansor-exec-nav__logo">
              <img src="/logo-ansor.png" alt="Logo GP Ansor" width={32} height={32} />
            </div>
            <div className="ansor-exec-nav__brand-text">
              <div className="ansor-exec-nav__brand-title">
                ANSOR <span>JOMBANG</span>
              </div>
              <div className="ansor-exec-nav__brand-sub">CMS Redaksi &amp; Organisasi</div>
            </div>
          </Link>

          <button
            type="button"
            onClick={() => setNavOpen(false)}
            className="ansor-exec-nav__collapse-btn"
            aria-label="Sembunyikan sidebar"
            title="Sembunyikan sidebar"
          >
            <PanelLeftClose size={17} />
          </button>
        </div>

        {/* ZONA 2: Scrollable Menu Area */}
        <nav className="ansor-exec-nav__menu" aria-label="Menu Utama CMS">
          {/* Item Tunggal: Ringkasan Redaksi */}
          <div className="ansor-exec-nav__primary">
            <Link
              href="/admin"
              onClick={handleMobileAutoClose}
              aria-current={isDashboardActive ? 'page' : undefined}
              className={`ansor-exec-nav__item ${isDashboardActive ? 'is-active' : ''}`}
            >
              <LayoutDashboard size={17} className="ansor-exec-nav__icon" />
              <span className="ansor-exec-nav__label">Ringkasan Redaksi</span>
            </Link>
          </div>

          {/* Grup Koleksi & Globals */}
          {groups.map((group) => {
            const isOpen = openGroups[group.key] ?? true
            return (
              <div key={group.key} className="ansor-exec-nav__group">
                <button
                  type="button"
                  onClick={() => toggleGroup(group.key)}
                  className="ansor-exec-nav__group-header"
                  aria-expanded={isOpen}
                >
                  <span>{group.title}</span>
                  <ChevronDown
                    size={14}
                    className={`ansor-exec-nav__chevron ${isOpen ? 'is-open' : ''}`}
                  />
                </button>

                {isOpen && (
                  <div className="ansor-exec-nav__group-items">
                    {group.items.map((item) => {
                      const active = isItemActive(item.href, item.exact)
                      const Icon = item.icon
                      return (
                        <Link
                          key={item.id}
                          id={item.id}
                          href={item.href}
                          onClick={handleMobileAutoClose}
                          aria-current={active ? 'page' : undefined}
                          className={`ansor-exec-nav__item ${active ? 'is-active' : ''}`}
                        >
                          <Icon size={17} className="ansor-exec-nav__icon" />
                          <span className="ansor-exec-nav__label">{item.label}</span>
                          {typeof item.badge === 'number' && item.badge > 0 && (
                            <span
                              className="ansor-exec-nav__badge"
                              title={`${item.badge} kiriman menunggu review redaksi`}
                            >
                              {item.badge}
                            </span>
                          )}
                        </Link>
                      )
                    })}
                  </div>
                )}
              </div>
            )
          })}
        </nav>

        {/* ZONA 3: Sticky Bottom Footer */}
        <div className="ansor-exec-nav__footer">
          <a
            href="/"
            target="_blank"
            rel="noopener noreferrer"
            className="ansor-exec-nav__footer-btn ansor-exec-nav__footer-btn--portal"
            title="Buka website publik ansorjombang.org"
          >
            <ExternalLink size={15} />
            <span>Portal Publik</span>
          </a>
          <Link
            href="/admin/logout"
            className="ansor-exec-nav__footer-btn ansor-exec-nav__footer-btn--logout"
            title="Keluar dari sesi CMS"
          >
            <LogOut size={15} />
            <span>Keluar</span>
          </Link>
        </div>
      </div>
    </aside>
  )
}

export default AdminNavClient
