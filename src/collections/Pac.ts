import type { CollectionConfig } from 'payload'
import { isEditorOrAdmin, isSuperAdmin } from '../access/roles'

export const Pac: CollectionConfig = {
  slug: 'pac',
  labels: {
    singular: 'PAC Kecamatan',
    plural: 'Direktori 21 PAC',
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'kodeWilayah', 'ketua', 'statusSk', 'totalRanting'],
    listSearchableFields: ['name', 'kodeWilayah', 'ketua'],
    group: 'Organisasi & Wilayah',
    components: {
      beforeListTable: ['@/components/admin/shared/CollectionQuickTabs'],
    },
  },
  access: {
    read: () => true,
    create: isSuperAdmin,
    update: isEditorOrAdmin,
    delete: isSuperAdmin,
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'name',
          label: 'Nama Kecamatan (PAC)',
          type: 'text',
          required: true,
          admin: {
            components: {
              Cell: '@/components/admin/shared/RichTitleCell',
            },
          },
        },
        {
          name: 'slug',
          label: 'Slug URL',
          type: 'text',
          required: true,
          unique: true,
          index: true,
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
          name: 'kodeWilayah',
          label: 'Kode Wilayah',
          type: 'text',
          required: true,
          unique: true,
          admin: {
            description: 'Format 35.17.xx (SIApps-ready)',
            components: {
              Cell: '@/components/admin/shared/MonoBadgeCell',
            },
          },
        },
        {
          name: 'postalCode',
          label: 'Kode Pos',
          type: 'text',
        },
        {
          name: 'totalRanting',
          label: 'Jumlah Ranting',
          type: 'number',
          defaultValue: 0,
          admin: {
            components: {
              Cell: '@/components/admin/shared/CountUnitCell',
            },
          },
        },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'ketua', label: 'Ketua PAC GP Ansor', type: 'text' },
        { name: 'sekretaris', label: 'Sekretaris PAC', type: 'text' },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'kasatkoryon', label: 'Kasatkoryon Banser', type: 'text' },
        { name: 'ketuaMdsra', label: 'Ketua MDS Rijalul Ansor', type: 'text' },
      ],
    },
    {
      name: 'statusSk',
      label: 'Status SK',
      type: 'select',
      defaultValue: 'Aktif',
      options: [
        { label: 'Aktif', value: 'Aktif' },
        { label: 'Masa Perpanjangan / Proses', value: 'Proses' },
        { label: 'Caretaker', value: 'Caretaker' },
      ],
      admin: {
        position: 'sidebar',
        components: {
          Cell: '@/components/admin/shared/UniversalBadgeCell',
        },
      },
    },
    {
      name: 'jumlahKaderSiapps',
      label: 'Jumlah Kader Terdata (SIApps)',
      type: 'number',
      defaultValue: 0,
      admin: {
        position: 'sidebar',
        description: 'Rekap statistik berkala dari dashboard SIApps cabang (angka agregat).',
        components: {
          Cell: '@/components/admin/shared/CountUnitCell',
        },
      },
    },
    {
      name: 'alamatSekretariat',
      label: 'Alamat Sekretariat PAC',
      type: 'textarea',
    },
    {
      type: 'row',
      fields: [
        { name: 'whatsapp', label: 'Kontak WhatsApp (628...)', type: 'text' },
        { name: 'instagram', label: 'Instagram (@pac_...)', type: 'text' },
      ],
    },
  ],
}
