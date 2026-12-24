import type { CollectionConfig } from 'payload'
import { isAuthenticated, isEditorOrAdmin } from '../access/roles'

export const Tags: CollectionConfig = {
  slug: 'tags',
  labels: {
    singular: 'Tag Topik',
    plural: 'Tag Topik',
  },
  admin: {
    useAsTitle: 'name',
    group: 'Konten & Media',
  },
  access: {
    read: () => true,
    create: isAuthenticated,
    update: isEditorOrAdmin,
    delete: isEditorOrAdmin,
  },
  fields: [
    {
      name: 'name',
      label: 'Nama Tag',
      type: 'text',
      required: true,
    },
    {
      name: 'slug',
      label: 'Slug Tag',
      type: 'text',
      required: true,
      unique: true,
      index: true,
    },
  ],
}
