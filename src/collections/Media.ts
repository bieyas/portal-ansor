import path from 'path'
import type { CollectionConfig } from 'payload'
import { canManageCategories, isAuthenticated } from '../access/roles'

export const Media: CollectionConfig = {
  slug: 'media',
  labels: {
    singular: 'Berkas Media',
    plural: 'Pustaka Media',
  },
  admin: {
    group: 'Konten & Media',
    useAsTitle: 'alt',
  },
  access: {
    read: () => true,
    create: isAuthenticated,
    update: canManageCategories,
    delete: canManageCategories,
  },
  upload: {
    staticDir: path.resolve(process.cwd(), 'media'),
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp', 'image/avif', 'application/pdf'],
    formatOptions: {
      format: 'webp',
      options: {
        quality: 82,
      },
    },
    imageSizes: [
      {
        name: 'thumbnail',
        width: 400,
        height: 250,
        position: 'centre',
        formatOptions: { format: 'webp', options: { quality: 80 } },
      },
      {
        name: 'card',
        width: 800,
        height: 500,
        position: 'centre',
        formatOptions: { format: 'webp', options: { quality: 82 } },
      },
      {
        name: 'og',
        width: 1200,
        height: 630,
        position: 'centre',
        formatOptions: { format: 'jpeg', options: { quality: 85 } },
      },
    ],
    adminThumbnail: 'thumbnail',
  },
  fields: [
    {
      name: 'alt',
      label: 'Teks Alternatif (Alt / SEO)',
      type: 'text',
      required: true,
    },
    {
      name: 'caption',
      label: 'Keterangan Foto (Caption)',
      type: 'text',
    },
    {
      name: 'credit',
      label: 'Kredit Fotografer / Sumber',
      type: 'text',
      admin: {
        placeholder: 'Contoh: Dok. Media PC GP Ansor Jombang',
      },
    },
  ],
}
