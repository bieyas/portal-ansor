import path from 'path'
import { fileURLToPath } from 'url'
import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import sharp from 'sharp'

import { Users } from './collections/Users'
import { Media } from './collections/Media'
import { Categories } from './collections/Categories'
import { Tags } from './collections/Tags'
import { Posts } from './collections/Posts'
import { Pac } from './collections/Pac'
import { Ranting } from './collections/Ranting'
import { Kader } from './collections/Kader'
import { OrgArchives } from './collections/OrgArchives'
import { Events } from './collections/Events'
import { Documents } from './collections/Documents'
import { SiteSettings } from './globals/SiteSettings'
import { OrganizationProfile } from './globals/OrganizationProfile'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    meta: {
      titleSuffix: '— CMS PC GP Ansor Jombang',
      icons: [{ rel: 'icon', type: 'image/png', url: '/favicon.png' }],
    },
    importMap: {
      baseDir: path.resolve(dirname),
    },
    components: {
      Nav: '@/components/admin/AdminNav',
      graphics: {
        Logo: '@/components/admin/AdminLogo',
        Icon: '@/components/admin/AdminIcon',
      },
      afterLogin: ['@/components/admin/AfterLogin'],
      beforeDashboard: ['@/components/admin/BeforeDashboard'],
      actions: ['@/components/admin/UpdateBell', '@/components/admin/HeaderProfilePill'],
      views: {
        systemUpdate: {
          Component: '@/components/admin/SystemUpdateView',
          path: '/system-update',
        },
      },
    },
  },
  collections: [
    Posts,
    Categories,
    Tags,
    Media,
    Pac,
    Ranting,
    Kader,
    OrgArchives,
    Events,
    Documents,
    Users,
  ],
  globals: [SiteSettings, OrganizationProfile],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || 'dev-secret-change-in-production-min-32-chars',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString:
        process.env.DATABASE_URL || 'postgresql://postgres:postgres@127.0.0.1:5432/ansor_portal',
    },
  }),
  sharp,
})
