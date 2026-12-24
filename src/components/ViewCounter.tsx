'use client'

import { useEffect } from 'react'

export function ViewCounter({ slug }: { slug: string }) {
  useEffect(() => {
    const key = `viewed:${slug}`
    try {
      if (sessionStorage.getItem(key)) return
      sessionStorage.setItem(key, '1')
    } catch {
      // ignore storage errors
    }

    fetch(`/api/post-view/${encodeURIComponent(slug)}`, {
      method: 'POST',
      keepalive: true,
    }).catch(() => {
      // non-blocking
    })
  }, [slug])

  return null
}
