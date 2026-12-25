import React from 'react'
import type { BeforeListTableServerProps } from 'payload'
import { PostsListTabsClient } from './PostsListTabsClient'

export async function PostsListTabs(props: BeforeListTableServerProps) {
  const { payload, user, hasCreatePermission, newDocumentURL } = props

  let counts = {
    all: 0,
    published: 0,
    pending: 0,
    draft: 0,
    headline: 0,
  }

  try {
    const authOpts = { overrideAccess: false as const, user: user || undefined }
    const [allRes, pubRes, pendRes, draftRes, headRes] = await Promise.all([
      payload.count({ collection: 'posts', ...authOpts }),
      payload.count({ collection: 'posts', where: { status: { equals: 'published' } }, ...authOpts }),
      payload.count({ collection: 'posts', where: { status: { equals: 'pending_review' } }, ...authOpts }),
      payload.count({ collection: 'posts', where: { status: { equals: 'draft' } }, ...authOpts }),
      payload.count({ collection: 'posts', where: { isHeadline: { equals: true } }, ...authOpts }),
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
