import React from 'react'
import type { BeforeListTableServerProps } from 'payload'
import { PostsListTabsClient } from './PostsListTabsClient'

export async function PostsListTabs(props: BeforeListTableServerProps) {
  const { payload, hasCreatePermission, newDocumentURL } = props

  let counts = {
    all: 0,
    published: 0,
    pending: 0,
    draft: 0,
    headline: 0,
  }

  try {
    const [allRes, pubRes, pendRes, draftRes, headRes] = await Promise.all([
      payload.count({ collection: 'posts' }),
      payload.count({ collection: 'posts', where: { status: { equals: 'published' } } }),
      payload.count({ collection: 'posts', where: { status: { equals: 'pending_review' } } }),
      payload.count({ collection: 'posts', where: { status: { equals: 'draft' } } }),
      payload.count({ collection: 'posts', where: { isHeadline: { equals: true } } }),
    ])

    counts = {
      all: allRes.totalDocs,
      published: pubRes.totalDocs,
      pending: pendRes.totalDocs,
      draft: draftRes.totalDocs,
      headline: headRes.totalDocs,
    }
  } catch {
    // fallback counts 0 jika query gagal
  }

  return (
    <PostsListTabsClient
      counts={counts}
      hasCreatePermission={hasCreatePermission}
      newDocumentURL={newDocumentURL || '/admin/collections/posts/create'}
    />
  )
}

export default PostsListTabs
