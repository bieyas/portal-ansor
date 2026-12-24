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
      label: 'Nama Kecamatan (PAC)',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      label: 'Slug URL',
      type: 'text',
      required: true,
      unique: true,
      index: true,
    },
    {
      name: 'kodeWilayah',
      label: 'Kode Wilayah Kemendagri',
      type: 'text',
      required: true,
      unique: true,
      admin: {
        description: 'Format 35.17.xx (SIApps-ready)',
      },
    },
    {
      name: 'postalCode',
      label: 'Kode Pos',
      type: 'text',
    },
    {
      name: 'totalRanting',
      label: 'Jumlah Desa / Kelurahan',
      type: 'number',
      defaultValue: 0,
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
      label: 'Status SK Kepengurusan',
      type: 'select',
      defaultValue: 'Aktif',
      options: [
        { label: 'Aktif', value: 'Aktif' },
        { label: 'Masa Perpanjangan / Proses', value: 'Proses' },
        { label: 'Caretaker', value: 'Caretaker' },
      ],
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
    {
      name: 'jumlahKaderSiapps',
      label: 'Jumlah Kader Terdata (SIApps)',
      type: 'number',
      defaultValue: 0,
      admin: {
        description: 'Rekap statistik berkala dari dashboard SIApps cabang (hanya angka agregat).',
      },
    },
  ],
}
