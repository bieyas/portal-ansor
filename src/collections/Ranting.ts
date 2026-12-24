import type { CollectionConfig } from 'payload'
import {
  canReadSensitiveField,
  createRantingAccess,
  deleteRantingAccess,
  extractId,
  getEffectiveScope,
  getRoleUser,
  updateRantingAccess,
} from '../access/roles'

export const Ranting: CollectionConfig = {
  slug: 'ranting',
  labels: {
    singular: 'Pimpinan Ranting',
    plural: 'Direktori 306 Ranting',
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'kodeWilayah', 'tipe', 'pac', 'statusSk'],
    listSearchableFields: ['name', 'kodeWilayah', 'ketua'],
    group: 'Organisasi & Wilayah',
    components: {
      beforeListTable: ['@/components/admin/shared/CollectionQuickTabs'],
    },
  },
  access: {
    read: () => true,
    create: createRantingAccess,
    update: updateRantingAccess,
    delete: deleteRantingAccess,
  },
  hooks: {
    beforeChange: [
      async ({ data, req }) => {
        const nextData = { ...data }
        const user = getRoleUser(req)
        if (user && user.role === 'admin' && getEffectiveScope(user) === 'pac') {
          const pacId = extractId(user.pac)
          if (pacId) nextData.pac = pacId
        }
        return nextData
      },
    ],
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'name',
          label: 'Nama Desa / Kelurahan',
          type: 'text',
          required: true,
          admin: {
            components: {
              Cell: '@/components/admin/shared/RichTitleCell',
            },
          },
        },
        {
          name: 'kodeWilayah',
          label: 'Kode Wilayah',
          type: 'text',
          required: true,
          unique: true,
          admin: {
            components: {
              Cell: '@/components/admin/shared/MonoBadgeCell',
            },
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'pac',
          label: 'PAC Kecamatan',
          type: 'relationship',
          relationTo: 'pac',
          required: true,
          index: true,
          admin: {
            components: {
              Cell: '@/components/admin/shared/RelationChipCell',
            },
          },
        },
        {
          name: 'ketua',
          label: 'Ketua Pimpinan Ranting',
          type: 'text',
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'sekretaris',
          label: 'Sekretaris Pimpinan Ranting',
          type: 'text',
        },
        {
          name: 'phone',
          label: 'Kontak Pimpinan (Internal)',
          type: 'text',
          access: { read: canReadSensitiveField },
          admin: {
            description: 'Tersimpan privat; tidak ditampilkan di portal publik.',
          },
        },
      ],
    },
    {
      name: 'nomorSk',
      label: 'Nomor SK Ranting',
      type: 'text',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'skEndDate',
      label: 'Masa Berlaku SK s.d.',
      type: 'date',
      admin: {
        position: 'sidebar',
      },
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
      admin: {
        position: 'sidebar',
        components: {
          Cell: '@/components/admin/shared/UniversalBadgeCell',
        },
      },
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
      admin: {
        position: 'sidebar',
        components: {
          Cell: '@/components/admin/shared/UniversalBadgeCell',
        },
      },
    },
  ],
}
