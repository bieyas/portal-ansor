'use client'

import React from 'react'
import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { PenLine, Star } from 'lucide-react'

interface PostsListTabsClientProps {
  counts: {
    all: number
    published: number
    pending: number
    draft: number
    headline: number
  }
  hasCreatePermission: boolean
  newDocumentURL: string
}

export function PostsListTabsClient({
  counts,
  hasCreatePermission,
  newDocumentURL,
}: PostsListTabsClientProps) {
  const searchParams = useSearchParams()
  const limit = searchParams.get('limit') || '10'
  const statusFilter = searchParams.get('where[status][equals]')
  const headlineFilter = searchParams.get('where[isHeadline][equals]')

  const activeTab = headlineFilter === 'true'
    ? 'headline'
    : statusFilter === 'published'
      ? 'published'
      : statusFilter === 'pending_review'
        ? 'pending'
        : statusFilter === 'draft'
          ? 'draft'
          : 'all'

  const baseUrl = `/admin/collections/posts?limit=${encodeURIComponent(limit)}&depth=1`

  const tabs = [
    {
      key: 'all',
      label: 'Semua Naskah',
      count: counts.all,
      href: baseUrl,
      dotClass: 'ansor-tab-dot--all',
    },
    {
      key: 'published',
      label: 'Terbit',
      count: counts.published,
      href: `${baseUrl}&where[status][equals]=published`,
      dotClass: 'ansor-tab-dot--published',
    },
    {
      key: 'pending',
      label: 'Menunggu Review',
      count: counts.pending,
      href: `${baseUrl}&where[status][equals]=pending_review`,
      dotClass: 'ansor-tab-dot--pending',
      urgent: counts.pending > 0,
    },
    {
      key: 'draft',
      label: 'Draft',
      count: counts.draft,
      href: `${baseUrl}&where[status][equals]=draft`,
      dotClass: 'ansor-tab-dot--draft',
    },
    {
      key: 'headline',
      label: 'Headline Utama',
      count: counts.headline,
      href: `${baseUrl}&where[isHeadline][equals]=true`,
      isStar: true,
    },
  ]

  return (
    <div className="ansor-posts-desk-bar">
      <div className="ansor-posts-tabs" role="tablist" aria-label="Filter Cepat Status Berita">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.key
          return (
            <Link
              key={tab.key}
              href={tab.href}
              role="tab"
              aria-selected={isActive}
              className={`ansor-posts-tab ${isActive ? 'is-active' : ''} ${
                tab.urgent ? 'is-urgent' : ''
              }`}
            >
              {tab.isStar ? (
                <Star size={13} className="ansor-posts-tab__star" />
              ) : (
                <span className={`ansor-tab-dot ${tab.dotClass}`} />
              )}
              <span>{tab.label}</span>
              <span className="ansor-posts-tab__count">{tab.count}</span>
            </Link>
          )
        })}
      </div>

      {hasCreatePermission && (
        <Link href={newDocumentURL} className="ansor-posts-create-cta">
          <PenLine size={15} />
          <span>Tulis Berita Baru</span>
        </Link>
      )}
    </div>
  )
}

export default PostsListTabsClient
