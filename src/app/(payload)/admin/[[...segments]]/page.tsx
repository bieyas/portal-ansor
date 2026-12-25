import type { Metadata } from 'next'
import { headers } from 'next/headers'
import { redirect } from 'next/navigation'
import { getPayload } from 'payload'
import config from '@payload-config'
import { RootPage, generatePageMetadata } from '@payloadcms/next/views'
import { importMap } from '../importMap'

type Args = {
  params: Promise<{
    segments?: string[]
  }>
  searchParams: Promise<{
    [key: string]: string | string[]
  }>
}

export const generateMetadata = ({ params, searchParams }: Args): Promise<Metadata> =>
  generatePageMetadata({ config, params: params.then((p) => ({ segments: p.segments || [] })), searchParams })

const Page = async ({ params, searchParams }: Args) => {
  const resolvedParams = await params
  const segments = resolvedParams.segments || []

  // Redirect otomatis role redaktur & kontributor ke ruang kerja /redaksi saat membuka root /admin
  if (segments.length === 0) {
    try {
      const hdrs = await headers()
      const payload = await getPayload({ config })
      const { user } = await payload.auth({ headers: hdrs })
      const role = (user as { role?: string } | null)?.role
      if (role === 'redaktur' || role === 'kontributor') {
        redirect('/redaksi')
      }
    } catch (err) {
      // Teruskan redirect Next.js
      if (err && typeof err === 'object' && 'digest' in err) {
        throw err
      }
    }
  }

  return RootPage({
    config,
    params: Promise.resolve({ segments }),
    searchParams,
    importMap,
  })
}

export default Page
