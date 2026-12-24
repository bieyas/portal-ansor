import type { CollectionConfig } from 'payload'
import { canManageDocuments } from '../access/roles'

export const Documents: CollectionConfig = {
  slug: 'documents',
  labels: {
    singular: 'Dokumen Organisasi',
    plural: 'Pusat Unduhan',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'kategori', 'tahun'],
    listSearchableFields: ['title', 'deskripsi'],
    group: 'Organisasi & Wilayah',
    components: {
      beforeListTable: ['@/components/admin/shared/CollectionQuickTabs'],
    },
  },
  access: {
    read: () => true,
    create: canManageDocuments,
    update: canManageDocuments,
    delete: canManageDocuments,
  },
  fields: [
    {
      name: 'title',
      label: 'Judul Dokumen',
      type: 'text',
      required: true,
      admin: {
        components: {
          Cell: '@/components/admin/shared/RichTitleCell',
        },
      },
    },
    {
      name: 'deskripsi',
      label: 'Keterangan Singkat',
      type: 'textarea',
    },
    {
      name: 'file',
      label: 'File Dokumen (PDF / Gambar)',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'externalUrl',
      label: 'Atau Tautan Unduhan Eksternal (Google Drive, dll.)',
      type: 'text',
    },
    {
      name: 'kategori',
      label: 'Kategori Dokumen',
      type: 'select',
      required: true,
      defaultValue: 'PO & Regulasi',
      options: [
        { label: 'AD/ART GP Ansor', value: 'AD/ART' },
        { label: 'Peraturan Organisasi (PO) & Regulasi', value: 'PO & Regulasi' },
        { label: 'Logo & Atribut Resmi', value: 'Logo & Atribut' },
        { label: 'Materi Kaderisasi & Khutbah', value: 'Materi Kaderisasi' },
      ],
      admin: {
        position: 'sidebar',
        components: {
          Cell: '@/components/admin/shared/UniversalBadgeCell',
        },
      },
    },
    {
      name: 'tahun',
      label: 'Tahun Terbit',
      type: 'number',
      defaultValue: 2026,
      admin: {
        position: 'sidebar',
        components: {
          Cell: '@/components/admin/shared/CountUnitCell',
        },
      },
    },
  ],
}
