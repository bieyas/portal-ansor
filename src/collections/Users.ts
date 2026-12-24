import type { CollectionConfig } from 'payload'
import { isSuperAdmin, isSuperAdminField } from '../access/roles'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: {
    singular: 'Pengguna Redaksi',
    plural: 'Pengguna & Redaksi',
  },
  auth: true,
  admin: {
    useAsTitle: 'fullName',
    defaultColumns: ['fullName', 'email', 'role', 'pac'],
    listSearchableFields: ['fullName', 'email', 'jabatan'],
    group: 'Administrasi',
    components: {
      beforeListTable: ['@/components/admin/shared/CollectionQuickTabs'],
    },
  },
  access: {
    read: ({ req }) => {
      if (!req.user) return false
      if (req.user.role === 'super_admin' || req.user.role === 'editor') return true
      return {
        id: {
          equals: req.user.id,
        },
      }
    },
    create: isSuperAdmin,
    update: ({ req }) => {
      if (!req.user) return false
      if (req.user.role === 'super_admin') return true
      return {
        id: {
          equals: req.user.id,
        },
      }
    },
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
          admin: {
            components: {
              Cell: '@/components/admin/shared/RichTitleCell',
            },
          },
        },
        {
          name: 'jabatan',
          label: 'Jabatan di Organisasi',
          type: 'text',
          admin: {
            placeholder: 'Contoh: Tim Media PAC Diwek / Redaktur PC',
          },
        },
      ],
    },
    {
      name: 'role',
      label: 'Peran (Role)',
      type: 'select',
      required: true,
      defaultValue: 'contributor_pac',
      saveToJWT: true,
      access: {
        create: isSuperAdminField,
        update: isSuperAdminField,
      },
      options: [
        { label: 'Super Admin (Tim IT PC)', value: 'super_admin' },
        { label: 'Redaktur / Editor (Media PC)', value: 'editor' },
        { label: 'Kontributor PAC / Lembaga', value: 'contributor_pac' },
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
      label: 'Asal PAC Kecamatan',
      type: 'relationship',
      relationTo: 'pac',
      admin: {
        position: 'sidebar',
        description: 'Wajib diisi untuk Kontributor PAC agar berita otomatis tertaut ke kecamatan.',
        components: {
          Cell: '@/components/admin/shared/RelationChipCell',
        },
      },
    },
    {
      name: 'nomorKta',
      label: 'Nomor KTA SIApps (Opsional)',
      type: 'text',
      admin: {
        position: 'sidebar',
        description: 'Persiapan integrasi verifikasi akun SIApps di masa mendatang.',
      },
    },
  ],
}
