import type { CollectionConfig } from 'payload'
import {
  extractId,
  isAdminPCOrSuper,
  isSuperAdmin,
  readKaderAccess,
  updateKaderAccess,
} from '../access/roles'

export const Kader: CollectionConfig = {
  slug: 'kader',
  labels: {
    singular: 'Data Kader & Pengurus',
    plural: 'Data Kader Internal',
  },
  admin: {
    useAsTitle: 'fullName',
    defaultColumns: ['fullName', 'jabatan', 'pac', 'ranting', 'statusVerifikasi'],
    listSearchableFields: ['fullName', 'ktaNumber', 'nik', 'phone'],
    group: 'Organisasi & Wilayah',
    description:
      'Data internal kader & pengurus (NIK, KTA, kontak). Tidak pernah ditampilkan ke portal publik atau API tanpa autentikasi.',
  },
  access: {
    read: readKaderAccess,
    create: isAdminPCOrSuper,
    update: updateKaderAccess,
    delete: isSuperAdmin,
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'fullName',
          label: 'Nama Lengkap',
          type: 'text',
          required: true,
        },
        {
          name: 'jabatan',
          label: 'Jabatan / Peran',
          type: 'select',
          defaultValue: 'MEMBER',
          options: [
            { label: 'Ketua (Leader)', value: 'LEADER' },
            { label: 'Sekretaris', value: 'SECRETARY' },
            { label: 'Kasatkoryon / Kasatkorcab Banser', value: 'KASAT_BANSER' },
            { label: 'Ketua MDS Rijalul Ansor', value: 'KETUA_MDS' },
            { label: 'Anggota / Pengurus', value: 'MEMBER' },
          ],
        },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'nik',
          label: 'NIK KTP (Internal)',
          type: 'text',
          admin: {
            description: 'Data sensitif internal — hanya tampil bagi Superadmin & Admin wilayah terkait.',
          },
        },
        {
          name: 'ktaNumber',
          label: 'Nomor KTA',
          type: 'text',
        },
      ],
    },
    {
      type: 'row',
      fields: [
        { name: 'phone', label: 'No. HP / WhatsApp (Internal)', type: 'text' },
        { name: 'email', label: 'Email (Internal)', type: 'email' },
      ],
    },
    {
      type: 'row',
      fields: [
        {
          name: 'gender',
          label: 'Jenis Kelamin',
          type: 'text',
        },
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
      name: 'statusVerifikasi',
      label: 'Status Data',
      type: 'select',
      defaultValue: 'terdata',
      options: [
        { label: 'Terdata di Organisasi', value: 'terdata' },
        { label: 'Terverifikasi Konfercab', value: 'terverifikasi' },
      ],
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'sumberData',
      label: 'Sumber Data',
      type: 'text',
      defaultValue: 'konfercab_2026',
      admin: {
        position: 'sidebar',
        readOnly: true,
      },
    },
  ],
}
