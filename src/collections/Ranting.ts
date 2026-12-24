import type { CollectionConfig } from 'payload'
import { isEditorOrAdmin, isSuperAdmin } from '../access/roles'

export const Ranting: CollectionConfig = {
  slug: 'ranting',
  labels: {
    singular: 'Pimpinan Ranting',
    plural: 'Direktori 306 Ranting',
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'tipe', 'pac', 'statusSk'],
    group: 'Organisasi & Wilayah',
  },
  access: {
    read: () => true,
    create: isSuperAdmin,
    update: isEditorOrAdmin,
    delete: isSuperAdmin,
  },
  fields: [
    {
      name: 'name',
      label: 'Nama Desa / Kelurahan',
      type: 'text',
      required: true,
    },
    {
      name: 'kodeWilayah',
      label: 'Kode Wilayah Kemendagri',
      type: 'text',
      required: true,
      unique: true,
    },
    {
      name: 'tipe',
      label: 'Tipe Wilayah',
      type: 'select',
      required: true,
      defaultValue: 'DESA',
      options: [
        { label: 'Desa', value: 'DESA' },
        { label: 'Kelurahan', value: 'KELURAHAN' },
      ],
    },
    {
      name: 'pac',
      label: 'PAC Kecamatan',
      type: 'relationship',
      relationTo: 'pac',
      required: true,
      index: true,
    },
    {
      name: 'ketua',
      label: 'Ketua Pimpinan Ranting',
      type: 'text',
    },
    {
      name: 'statusSk',
      label: 'Status SK Ranting',
      type: 'select',
      defaultValue: 'Aktif',
      options: [
        { label: 'Aktif', value: 'Aktif' },
        { label: 'Proses', value: 'Proses' },
        { label: 'Belum Terbentuk', value: 'Belum' },
      ],
    },
  ],
}
