import type { CollectionConfig } from 'payload'
import { isEditorOrAdmin } from '../access/roles'

export const Documents: CollectionConfig = {
  slug: 'documents',
  labels: {
    singular: 'Dokumen Organisasi',
    plural: 'Pusat Unduhan',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'kategori', 'tahun'],
    group: 'Organisasi & Wilayah',
  },
  access: {
    read: () => true,
    create: isEditorOrAdmin,
    update: isEditorOrAdmin,
    delete: isEditorOrAdmin,
  },
  fields: [
    {
      name: 'title',
      label: 'Judul Dokumen',
      type: 'text',
      required: true,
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
    },
    {
      name: 'tahun',
      label: 'Tahun Terbit',
      type: 'number',
      defaultValue: 2026,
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
  ],
}
