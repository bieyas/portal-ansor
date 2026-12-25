import type { CollectionConfig } from 'payload'
import {
  canPublishPosts,
  canSetHeadline,
  canSetHeadlineField,
  deletePostsAccess,
  extractId,
  getEffectiveScope,
  getRoleUser,
  isAuthenticated,
  readPostsAccess,
  updatePostsAccess,
} from '../access/roles'

function slugify(input: string): string {
  return input
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
}

export const Posts: CollectionConfig = {
  slug: 'posts',
  labels: {
    singular: 'Artikel / Berita',
    plural: 'Berita & Khazanah',
  },
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', 'status', 'isHeadline', 'views', 'publishedAt'],
    listSearchableFields: ['title', 'excerpt', 'slug'],
    group: 'Konten & Media',
    components: {
      beforeListTable: ['@/components/admin/posts/PostsListTabs'],
    },
  },
  access: {
    read: readPostsAccess,
    create: isAuthenticated,
    update: updatePostsAccess,
    delete: deletePostsAccess,
  },
  hooks: {
    beforeChange: [
      async ({ data, req, operation, originalDoc }) => {
        const nextData = { ...data }

        // Generate slug otomatis dari judul jika kosong
        if (!nextData.slug && typeof nextData.title === 'string') {
          nextData.slug = slugify(nextData.title)
        }

        const user = getRoleUser(req)
        const scope = getEffectiveScope(user)
        const userPacId = extractId(user?.pac)
        const userRantingId = extractId(user?.ranting)
        const isPrivilegedPc =
          user?.role === 'super_admin' ||
          user?.role === 'redaktur' ||
          (user?.role === 'admin' && scope === 'pc')

        if (operation === 'create' && user) {
          if (!isPrivilegedPc || !nextData.author) {
            nextData.author = user.id
          }
          if (!nextData.pac && userPacId) {
            nextData.pac = userPacId
          }
          if (!nextData.ranting && userRantingId) {
            nextData.ranting = userRantingId
          }
          nextData.views = 0
        }

        if (operation === 'update' && originalDoc) {
          // Cegah pemalsuan author & jumlah pembaca oleh user non-PC
          if (!isPrivilegedPc) {
            nextData.author = extractId(originalDoc.author) ?? user?.id
            nextData.views = typeof originalDoc.views === 'number' ? originalDoc.views : 0
          }
        }

        // Isolasi wilayah: Admin PAC/PR & Kontributor tidak bisa memindahkan berita ke wilayah lain
        if (user && user.role !== 'super_admin' && user.role !== 'redaktur' && scope !== 'pc') {
          if (userPacId) {
            nextData.pac = userPacId
          }
          if (scope === 'pr' && userRantingId) {
            nextData.ranting = userRantingId
          }
        }

        // Aturan Publish:
        // - Superadmin, Redaktur PC, Admin PC, Admin PAC (wilayahnya sendiri), atau customPermissions.canPublishPosts -> Boleh publish
        // - Admin PR & Kontributor (PAC/PR) -> Wajib menunggu review (pending_review)
        if (!canPublishPosts(user) && nextData.status === 'published') {
          nextData.status = 'pending_review'
        }

        // Aturan Headline & Pilihan Editor (hanya PC / Redaktur / Superadmin / custom override)
        if (!canSetHeadline(user)) {
          nextData.isHeadline = false
          nextData.isEditorsPick = false
        }

        // Isi publishedAt otomatis saat pertama kali dipublikasikan
        if (nextData.status === 'published' && !nextData.publishedAt) {
          nextData.publishedAt = new Date().toISOString()
        }

        return nextData
      },
    ],
  },
  fields: [
    {
      name: 'title',
      label: 'Judul & Informasi Naskah',
      type: 'text',
      required: true,
      admin: {
        components: {
          Cell: '@/components/admin/posts/PostTitleCell',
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
        description: 'Otomatis dibuat dari judul jika dikosongkan.',
      },
    },
    {
      name: 'excerpt',
      label: 'Ringkasan / Lead Berita',
      type: 'textarea',
      required: true,
      maxLength: 300,
      admin: {
        description: 'Ditampilkan di kartu berita dan deskripsi preview WhatsApp/SEO.',
      },
    },
    {
      name: 'featuredImage',
      label: 'Gambar Utama',
      type: 'upload',
      relationTo: 'media',
    },
    {
      name: 'imageCaption',
      label: 'Keterangan Foto',
      type: 'text',
    },
    {
      name: 'arabicOpening',
      label: 'Muqaddimah / Teks Arab Pembuka (Opsional — Khusus Khutbah/Aswaja)',
      type: 'textarea',
      admin: {
        description: 'Akan ditampilkan rata kanan (RTL) dengan font Arab khusus di bagian atas artikel.',
      },
    },
    {
      name: 'content',
      label: 'Isi Artikel',
      type: 'richText',
      required: true,
    },
    {
      type: 'row',
      fields: [
        {
          name: 'category',
          label: 'Rubrik',
          type: 'relationship',
          relationTo: 'categories',
          required: true,
          index: true,
          admin: {
            components: {
              Cell: '@/components/admin/posts/PostCategoryCell',
            },
          },
        },
        {
          name: 'pac',
          label: 'Terkait PAC Kecamatan (Opsional)',
          type: 'relationship',
          relationTo: 'pac',
          index: true,
        },
        {
          name: 'ranting',
          label: 'Terkait Ranting / PR (Opsional)',
          type: 'relationship',
          relationTo: 'ranting',
          index: true,
          filterOptions: ({ data }) => {
            const pacId = extractId(data?.pac)
            if (!pacId) return true
            return {
              pac: {
                equals: pacId,
              },
            }
          },
        },
      ],
    },
    {
      name: 'tags',
      label: 'Tag / Topik',
      type: 'relationship',
      relationTo: 'tags',
      hasMany: true,
    },
    {
      name: 'status',
      label: 'Status Publikasi',
      type: 'select',
      required: true,
      defaultValue: 'draft',
      index: true,
      options: [
        { label: 'Draft', value: 'draft' },
        { label: 'Menunggu Review Redaksi', value: 'pending_review' },
        { label: 'Terbit (Published)', value: 'published' },
      ],
      admin: {
        position: 'sidebar',
        components: {
          Cell: '@/components/admin/posts/PostStatusCell',
        },
      },
    },
    {
      name: 'publishedAt',
      label: 'Tanggal Tayang',
      type: 'date',
      admin: {
        position: 'sidebar',
        date: {
          pickerAppearance: 'dayAndTime',
        },
        components: {
          Cell: '@/components/admin/posts/PostDateCell',
        },
      },
    },
    {
      name: 'isHeadline',
      label: 'Sorotan',
      type: 'checkbox',
      defaultValue: false,
      access: {
        create: canSetHeadlineField,
        update: canSetHeadlineField,
      },
      admin: {
        position: 'sidebar',
        description: 'Centang untuk menampilkan artikel ini di Hero Headline utama beranda.',
        components: {
          Cell: '@/components/admin/posts/PostHighlightCell',
        },
      },
    },
    {
      name: 'isEditorsPick',
      label: 'Pilihan Editor',
      type: 'checkbox',
      defaultValue: false,
      access: {
        create: canSetHeadlineField,
        update: canSetHeadlineField,
      },
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'views',
      label: 'Pembaca',
      type: 'number',
      defaultValue: 0,
      admin: {
        position: 'sidebar',
        readOnly: true,
        components: {
          Cell: '@/components/admin/posts/PostViewsCell',
        },
      },
    },
    {
      name: 'author',
      label: 'Penulis / Kontributor',
      type: 'relationship',
      relationTo: 'users',
      admin: {
        position: 'sidebar',
      },
    },
    {
      name: 'editorName',
      label: 'Nama Editor (Tampil di Bawah Artikel)',
      type: 'text',
      admin: {
        position: 'sidebar',
        placeholder: 'Contoh: Redaksi PC GP Ansor Jombang',
      },
    },
  ],
}
