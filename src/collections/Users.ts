import type { CollectionConfig } from 'payload'
import {
  createUsersAccess,
  deleteUsersAccess,
  extractId,
  getEffectiveScope,
  getRoleUser,
  isAdminPCOrSuperField,
  isSuperAdminField,
  readUsersAccess,
  updateUsersAccess,
} from '../access/roles'

export const Users: CollectionConfig = {
  slug: 'users',
  labels: {
    singular: 'Pengguna Redaksi',
    plural: 'Pengguna & Redaksi',
  },
  auth: true,
  admin: {
    useAsTitle: 'fullName',
    defaultColumns: ['fullName', 'email', 'role', 'scopeLevel', 'pac', 'ranting'],
    listSearchableFields: ['fullName', 'email', 'jabatan'],
    group: 'Administrasi',
    components: {
      beforeListTable: ['@/components/admin/shared/CollectionQuickTabs'],
    },
  },
  access: {
    read: readUsersAccess,
    create: createUsersAccess,
    update: updateUsersAccess,
    delete: deleteUsersAccess,
  },
  hooks: {
    beforeValidate: [
      async ({ data, req, operation }) => {
        if (!data) return data
        const nextData = { ...data }
        const actor = getRoleUser(req)

        // Normalisasi scope otomatis untuk Superadmin & Redaktur
        if (nextData.role === 'super_admin' || nextData.role === 'redaktur') {
          nextData.scopeLevel = 'pc'
        } else if (!nextData.scopeLevel) {
          nextData.scopeLevel = nextData.role === 'admin' ? 'pc' : 'pac'
        }

        // Privilege Escalation Guard saat aktor bukan super_admin
        if (actor && actor.role !== 'super_admin') {
          const actorScope = getEffectiveScope(actor)
          const actorPacId = extractId(actor.pac)
          const actorRantingId = extractId(actor.ranting)

          // Tidak boleh membuat atau mempromosikan ke super_admin
          if (nextData.role === 'super_admin') {
            throw new Error('Hanya Superadmin yang dapat membuat atau mengubah akun Superadmin.')
          }

          if (actor.role === 'admin' && actorScope === 'pac') {
            if (nextData.role === 'redaktur' || nextData.scopeLevel === 'pc') {
              throw new Error('Admin PAC hanya dapat mengelola akun tingkat PAC atau PR di kecamatannya.')
            }
            if (actorPacId) {
              nextData.pac = actorPacId
            }
          }

          if (actor.role === 'admin' && actorScope === 'pr') {
            if (operation === 'create') {
              nextData.role = 'kontributor'
              nextData.scopeLevel = 'pr'
            }
            if (actorPacId) nextData.pac = actorPacId
            if (actorRantingId) nextData.ranting = actorRantingId
          }
        }

        // Validasi konsistensi PAC & Ranting
        if (nextData.scopeLevel === 'pac' && !nextData.pac && nextData.role !== 'super_admin') {
          throw new Error('Akun tingkat PAC wajib memilih Asal PAC Kecamatan.')
        }

        if (nextData.scopeLevel === 'pr') {
          if (!nextData.pac || !nextData.ranting) {
            throw new Error('Akun tingkat PR wajib memilih Asal PAC Kecamatan dan Pimpinan Ranting.')
          }
          const rantingId = extractId(nextData.ranting)
          const pacId = extractId(nextData.pac)
          if (rantingId && pacId) {
            const rantingDoc = await req.payload.findByID({
              collection: 'ranting',
              id: rantingId,
              depth: 0,
            })
            const rantingPacId = extractId(rantingDoc?.pac)
            if (rantingPacId && String(rantingPacId) !== String(pacId)) {
              throw new Error('Pimpinan Ranting yang dipilih tidak berada di bawah PAC Kecamatan tersebut.')
            }
          }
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
            placeholder: 'Contoh: Admin PAC Diwek / Redaktur PC',
          },
        },
      ],
    },
    {
      name: 'role',
      label: 'Peran (Role)',
      type: 'select',
      required: true,
      defaultValue: 'kontributor',
      saveToJWT: true,
      access: {
        create: ({ req }) => {
          const u = getRoleUser(req)
          return u?.role === 'super_admin' || (u?.role === 'admin' && getEffectiveScope(u) !== 'pr')
        },
        update: ({ req }) => {
          const u = getRoleUser(req)
          return u?.role === 'super_admin' || (u?.role === 'admin' && getEffectiveScope(u) === 'pc')
        },
      },
      options: [
        { label: 'Superadmin (Developer & User Khusus)', value: 'super_admin' },
        { label: 'Admin (PC / PAC / PR)', value: 'admin' },
        { label: 'Redaktur (Media/Berita & Event PC)', value: 'redaktur' },
        { label: 'Kontributor (Media/Berita PAC / PR)', value: 'kontributor' },
      ],
      admin: {
        position: 'sidebar',
        components: {
          Cell: '@/components/admin/shared/UniversalBadgeCell',
        },
      },
    },
    {
      name: 'scopeLevel',
      label: 'Tingkat Organisasi',
      type: 'select',
      required: true,
      defaultValue: 'pac',
      saveToJWT: true,
      access: {
        create: ({ req }) => {
          const u = getRoleUser(req)
          return u?.role === 'super_admin' || (u?.role === 'admin' && getEffectiveScope(u) !== 'pr')
        },
        update: isAdminPCOrSuperField,
      },
      options: [
        { label: 'PC (Kabupaten Jombang)', value: 'pc' },
        { label: 'PAC (Kecamatan)', value: 'pac' },
        { label: 'PR (Desa / Kelurahan)', value: 'pr' },
      ],
      admin: {
        position: 'sidebar',
        description: 'Superadmin & Redaktur otomatis tingkat PC. Admin & Kontributor terisolasi sesuai tingkat ini.',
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
      saveToJWT: true,
      admin: {
        position: 'sidebar',
        description: 'Wajib untuk akun tingkat PAC & PR.',
        components: {
          Cell: '@/components/admin/shared/RelationChipCell',
        },
      },
    },
    {
      name: 'ranting',
      label: 'Asal Pimpinan Ranting (PR)',
      type: 'relationship',
      relationTo: 'ranting',
      saveToJWT: true,
      filterOptions: ({ data }) => {
        const pacId = extractId(data?.pac)
        if (!pacId) return true
        return {
          pac: {
            equals: pacId,
          },
        }
      },
      admin: {
        position: 'sidebar',
        description: 'Wajib untuk akun tingkat PR (Desa / Kelurahan).',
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
    {
      name: 'customPermissions',
      label: 'Custom Izin Akses (Khusus Superadmin)',
      type: 'group',
      saveToJWT: true,
      access: {
        read: isSuperAdminField,
        create: isSuperAdminField,
        update: isSuperAdminField,
      },
      admin: {
        description:
          'Berikan hak akses tambahan khusus untuk akun ini tanpa mengubah peran utamanya. Hanya dapat dilihat dan diubah oleh Superadmin.',
        condition: (data) => data?.role !== 'super_admin',
      },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'canPublishPosts', label: 'Boleh Publish Berita Langsung', type: 'checkbox', defaultValue: false },
            { name: 'canSetHeadline', label: 'Boleh Atur Headline & Pilihan Editor', type: 'checkbox', defaultValue: false },
          ],
        },
        {
          type: 'row',
          fields: [
            { name: 'canManageCategories', label: 'Boleh Kelola Rubrik & Kategori', type: 'checkbox', defaultValue: false },
            { name: 'canManageDocuments', label: 'Boleh Kelola Pusat Unduhan', type: 'checkbox', defaultValue: false },
          ],
        },
        {
          type: 'row',
          fields: [
            { name: 'canManageOrgProfile', label: 'Boleh Edit Profil & Struktur PC', type: 'checkbox', defaultValue: false },
            { name: 'canManageSiteSettings', label: 'Boleh Edit Pengaturan Situs & SIApps', type: 'checkbox', defaultValue: false },
          ],
        },
        {
          type: 'row',
          fields: [
            { name: 'canManageEventsGlobal', label: 'Boleh Kelola Semua Agenda Lintas Wilayah', type: 'checkbox', defaultValue: false },
            { name: 'canManageUsersInScope', label: 'Boleh Kelola Akun di Wilayahnya', type: 'checkbox', defaultValue: false },
          ],
        },
        {
          name: 'canUseSystemUpdate',
          label: 'Boleh Akses Halaman Update Sistem (GitHub Auto-Update)',
          type: 'checkbox',
          defaultValue: false,
        },
      ],
    },
  ],
}
