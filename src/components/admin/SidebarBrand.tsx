'use client'

import React from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { LayoutDashboard, ExternalLink } from 'lucide-react'

export function SidebarBrand() {
  const pathname = usePathname()
  const isDashboardRoot = pathname === '/admin' || pathname === '/admin/'

  return (
    <div className="ansor-sidebar-brand">
      <Link href="/admin" className="ansor-sidebar-brand__lockup">
        <div className="ansor-sidebar-brand__logo-box">
          <img
            src="/logo-ansor.png"
            alt="Logo GP Ansor"
            width={34}
            height={34}
          />
        </div>
        <div className="ansor-sidebar-brand__text">
          <div className="ansor-sidebar-brand__title">
            ANSOR <span>JOMBANG</span>
          </div>
          <div className="ansor-sidebar-brand__subtitle">CMS Redaksi &amp; Organisasi</div>
        </div>
      </Link>

      <div className="ansor-sidebar-brand__nav">
        <Link
          href="/admin"
          className={`ansor-sidebar-brand__pill ${isDashboardRoot ? 'is-active' : ''}`}
        >
          <LayoutDashboard size={15} />
          <span>Ringkasan Redaksi</span>
        </Link>
        <a
          href="/"
          target="_blank"
          rel="noopener noreferrer"
          className="ansor-sidebar-brand__portal-link"
          title="Buka portal publik ansorjombang.org"
        >
          <span>Portal Publik</span>
          <ExternalLink size={13} />
        </a>
      </div>
    </div>
  )
}

export default SidebarBrand
