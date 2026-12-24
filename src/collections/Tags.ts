import type { CollectionConfig } from 'payload'
import { canManageCategories, isAuthenticated } from '../access/roles'

export const Tags: CollectionConfig = {
  slug: 'tags',
  labels: {
    singular: 'Tag Topik',
    plural: 'Tag Topik',
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'slug'],
    listSearchableFields: ['name', 'slug'],
    group: 'Konten & Media',
  },
  access: {
    read: () => true,
    create: isAuthenticated,
    update: canManageCategories,
    delete: canManageCategories,
  },
  fields: [
    {
      type: 'row',
      fields: [
        {
          name: 'name',
          label: 'Nama Tag',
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
          label: 'Slug Tag',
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
  ],
}
