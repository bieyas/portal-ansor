import type { CollectionConfig } from 'payload'
import { isAuthenticated, isEditorOrAdmin } from '../access/roles'

export const Events: CollectionConfig = {
  slug: 'events',
  labels: {
    singular: 'Agenda & Kaderisasi',
    plural: 'Agenda & Kaderisasi',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'jenis', 'tanggalMulai', 'lokasi'],
    listSearchableFields: ['title', 'lokasi', 'penyelenggara'],
    group: 'Organisasi & Wilayah',
    components: {
      beforeListTable: ['@/components/admin/shared/CollectionQuickTabs'],
    },
  },
  access: {
    read: () => true,
    create: isAuthenticated,
    update: isEditorOrAdmin,
    delete: isEditorOrAdmin,
  },
  fields: [
    {
      name: 'title',
      label: 'Nama Kegiatan',
      type: 'text',
      required: true,
      admin: {
        components: {
          Cell: '@/components/admin/shared/RichTitleCell',
        },
      },
    },
    {
      type: 'row',
      fields: [
        {
          name: 'tanggalMulai',
          label: 'Tanggal Mulai',
          type: 'date',
          required: true,
          admin: {
            date: { pickerAppearance: 'dayAndTime' },
            components: {
              Cell: '@/components/admin/posts/PostDateCell',
            },
          },
        },
        {
          name: 'tanggalSelesai',
          label: 'Tanggal Selesai',
          type: 'date',
          admin: {
            date: { pickerAppearance: 'dayAndTime' },
            components: {
              Cell: '@/components/admin/posts/PostDateCell',
            },
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'lokasi',
          label: 'Lokasi Kegiatan',
          type: 'text',
          required: true,
        },
        {
          name: 'penyelenggara',
          label: 'Penyelenggara',
          type: 'text',
          defaultValue: 'PC GP Ansor Kabupaten Jombang',
        },
      ],
    },
    {
      name: 'deskripsi',
      label: 'Deskripsi Singkat',
      type: 'textarea',
    },
    {
      name: 'linkPendaftaran',
      label: 'Tautan Pendaftaran / Info (Opsional)',
      type: 'text',
      admin: {
        placeholder: 'https://... atau link SIApps / WhatsApp',
      },
    },
    {
      name: 'jenis',
      label: 'Jenis Kegiatan',
      type: 'select',
      required: true,
      defaultValue: 'PKD',
      options: [
        { label: 'PKD (Pelatihan Kepemimpinan Dasar)', value: 'PKD' },
        { label: 'PKL (Pelatihan Kepemimpinan Lanjutan)', value: 'PKL' },
        { label: 'Diklatsar Banser', value: 'Diklatsar' },
        { label: 'Rutinan MDS Rijalul Ansor', value: 'Rutinan MDSRA' },
        { label: 'Rapat / Pelantikan / Umum', value: 'Umum' },
      ],
      admin: {
        position: 'sidebar',
        components: {
          Cell: '@/components/admin/shared/UniversalBadgeCell',
        },
      },
    },
    {
      name: 'pac',
      label: 'PAC Penyelenggara (Opsional)',
      type: 'relationship',
      relationTo: 'pac',
      admin: {
        position: 'sidebar',
        components: {
          Cell: '@/components/admin/shared/RelationChipCell',
        },
      },
    },
  ],
}
