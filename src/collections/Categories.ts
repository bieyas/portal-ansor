import type { CollectionConfig } from 'payload'
import { isEditorOrAdmin } from '../access/roles'

export const Categories: CollectionConfig = {
  slug: 'categories',
  labels: {
    singular: 'Rubrik',
    plural: 'Rubrik & Kategori',
  },
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'slug', 'order', 'showInNavbar'],
    group: 'Konten & Media',
  },
  access: {
    read: () => true,
    create: isEditorOrAdmin,
    update: isEditorOrAdmin,
    delete: isEditorOrAdmin,
  },
  fields: [
    {
      name: 'name',
      label: 'Nama Rubrik',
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
      name: 'description',
      label: 'Deskripsi Singkat',
      type: 'textarea',
    },
    {
      name: 'order',
      label: 'Urutan Tampil',
      type: 'number',
      defaultValue: 10,
    },
    {
      name: 'showInNavbar',
      label: 'Tampilkan di Menu Utama',
      type: 'checkbox',
      defaultValue: true,
    },
  ],
}
