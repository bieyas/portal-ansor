import type { GlobalConfig } from 'payload'
import { canManageOrgProfile } from '../access/roles'

export const OrganizationProfile: GlobalConfig = {
  slug: 'organization-profile',
  label: 'Profil & Struktur PC',
  admin: {
    group: 'Organisasi & Wilayah',
  },
  access: {
    read: () => true,
    update: canManageOrgProfile,
  },
  fields: [
    {
      name: 'masaKhidmat',
      label: 'Masa Khidmat Kepengurusan',
      type: 'text',
      defaultValue: '2026–2030',
    },
    {
      name: 'sejarah',
      label: 'Sejarah Singkat GP Ansor Jombang',
      type: 'textarea',
      defaultValue:
        'Gerakan Pemuda Ansor (GP Ansor) Kabupaten Jombang adalah badan otonom Nahdlatul Ulama yang menghimpun pemuda Islam Ahlussunnah wal Jamaah di Kota Santri Jombang, berperan aktif dalam pengkaderan, dakwah keislaman moderat, bela negara melalui Banser, dan pemberdayaan masyarakat.',
    },
    {
      name: 'visi',
      label: 'Visi',
      type: 'textarea',
      defaultValue:
        'Mewujudkan kader muda Nahdlatul Ulama Jombang yang militan, berilmu, mandiri secara ekonomi, serta menjadi garda terdepan menjaga akidah Ahlussunnah wal Jamaah An-Nahdliyah dan keutuhan NKRI.',
    },
    {
      name: 'misi',
      label: 'Daftar Misi',
      type: 'array',
      fields: [
        {
          name: 'poin',
          label: 'Poin Misi',
          type: 'text',
          required: true,
        },
      ],
    },
    {
      name: 'pengurusHarian',
      label: 'Susunan Pengurus Harian PC',
      type: 'array',
      fields: [
        { name: 'jabatan', label: 'Jabatan', type: 'text', required: true },
        { name: 'nama', label: 'Nama Pengurus', type: 'text', required: true },
      ],
    },
    {
      name: 'lembaga',
      label: 'Badan & Lembaga Semi Otonom',
      type: 'array',
      fields: [
        { name: 'namaLembaga', label: 'Nama Badan/Lembaga', type: 'text', required: true },
        { name: 'pimpinan', label: 'Pimpinan / Kasatkorcab / Ketua', type: 'text' },
        { name: 'deskripsi', label: 'Fokus Program', type: 'textarea' },
      ],
    },
  ],
}
