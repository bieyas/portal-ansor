import type { CollectionConfig } from 'payload'
import {
  extractId,
  isAdminPCOrSuper,
  isSuperAdmin,
  readOrgArchivesAccess,
} from '../access/roles'

export const OrgArchives: CollectionConfig = {
  slug: 'org-archives',
  labels: {
    singular: 'Arsip Dokumen Internal',
    plural: 'Arsip Dokumen Internal',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'pac', 'ranting'],
    listSearchableFields: ['title', 'fileName', 'category'],
    group: 'Organisasi & Wilayah',
    description:
      'Metadata arsip internal (SK, Mandat, KTA, Pas Foto) dari Konfercab. Tidak pernah dipublikasikan ke portal umum.',
  },
  access: {
    read: readOrgArchivesAccess,
    create: isAdminPCOrSuper,
    update: isAdminPCOrSuper,
    delete: isSuperAdmin,
  },
  fields: [
    {
      name: 'title',
      label: 'Nama Arsip',
      type: 'text',
      required: true,
    },
    {
      type: 'row',
      fields: [
        {
          name: 'category',
          label: 'Kategori Arsip',
          type: 'select',
          required: true,
          options: [
            { label: 'SK Kepengurusan', value: 'SK_MANAGEMENT' },
            { label: 'Surat Mandat', value: 'MANDATE_LETTER' },
            { label: 'Salinan KTA', value: 'KTA_COPY' },
            { label: 'Pas Foto', value: 'PASS_PHOTO' },
            { label: 'Lainnya', value: 'OTHER' },
          ],
        },
        {
          name: 'fileName',
          label: 'Nama File Asli',
          type: 'text',
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'sourcePath',
          label: 'Path Referensi Arsip (Privat)',
          type: 'text',
          admin: {
            description: 'Tersimpan sebagai referensi internal non-publik.',
          },
        },
        {
          name: 'mimeType',
          label: 'Tipe File',
          type: 'text',
        },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'fileSize', label: 'Ukuran (bytes)', type: 'number' },
        {
          name: 'externalId',
          label: 'ID Referensi Konfercab',
          type: 'text',
          unique: true,
          admin: { readOnly: true },
        },
      ],
    },
    {
      name: 'pac',
      label: 'PAC Kecamatan',
      type: 'relationship',
      relationTo: 'pac',
      index: true,
      admin: {
        position: 'sidebar',
        components: {
          Cell: '@/components/admin/shared/RelationChipCell',
        },
      },
    },
    {
      name: 'ranting',
      label: 'Pimpinan Ranting (PR)',
      type: 'relationship',
      relationTo: 'ranting',
      index: true,
      filterOptions: ({ data }) => {
        const pacId = extractId(data?.pac)
        if (!pacId) return true
        return { pac: { equals: pacId } }
      },
      admin: {
        position: 'sidebar',
        components: {
          Cell: '@/components/admin/shared/RelationChipCell',
        },
      },
    },
    {
      name: 'kader',
      label: 'Terkait Kader',
      type: 'relationship',
      relationTo: 'kader',
      admin: {
        position: 'sidebar',
      },
    },
  ],
}
