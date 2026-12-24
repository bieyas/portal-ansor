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
    group: 'Organisasi & Wilayah',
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
    },
    {
      type: 'row',
      fields: [
        {
          name: 'tanggalMulai',
          label: 'Tanggal Mulai',
          type: 'date',
          required: true,
          admin: { date: { pickerAppearance: 'dayAndTime' } },
        },
        {
          name: 'tanggalSelesai',
          label: 'Tanggal Selesai',
          type: 'date',
          admin: { date: { pickerAppearance: 'dayAndTime' } },
        },
      ],
    },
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
    {
      name: 'pac',
      label: 'PAC Penyelenggara (Opsional)',
      type: 'relationship',
      relationTo: 'pac',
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
  ],
}
