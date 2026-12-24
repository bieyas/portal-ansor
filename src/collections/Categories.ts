import type { CollectionConfig } from 'payload'
import { canManageCategories } from '../access/roles'

export const Categories: CollectionConfig = {
  slug: 'categories',
  labels: {
    singular: 'Rubrik',
    plural: 'Rubrik & Kategori',
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'slug', 'order', 'showInNavbar'],
    listSearchableFields: ['name', 'slug', 'description'],
    group: 'Konten & Media',
  },
  access: {
    read: () => true,
    create: canManageCategories,
    update: canManageCategories,
    delete: canManageCategories,
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'name',
          label: 'Nama Rubrik',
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
      name: 'description',
      label: 'Deskripsi Singkat',
      type: 'textarea',
    },
    {
      name: 'order',
      label: 'Urutan Tampil',
      type: 'number',
      defaultValue: 10,
      admin: {
        position: 'sidebar',
        components: {
          Cell: '@/components/admin/shared/CountUnitCell',
        },
      },
    },
    {
      name: 'showInNavbar',
      label: 'Status Menu Navigasi',
      type: 'checkbox',
      defaultValue: true,
      admin: {
        position: 'sidebar',
        description: 'Centang agar rubrik ini muncul pada bar navigasi utama portal.',
        components: {
          Cell: '@/components/admin/shared/UniversalBadgeCell',
        },
      },
    },
  ],
}
