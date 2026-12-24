import type { GlobalConfig } from 'payload'
import { canManageSiteSettings } from '../access/roles'

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Pengaturan Situs & SIApps',
  admin: {
    group: 'Administrasi',
  },
  access: {
    read: () => true,
    update: canManageSiteSettings,
  },
  fields: [
    {
      name: 'siteName',
      label: 'Nama Situs',
      type: 'text',
      defaultValue: 'PC GP Ansor Kabupaten Jombang',
    },
    {
      name: 'tagline',
      label: 'Tagline',
      type: 'text',
      defaultValue: 'Portal Berita, Khazanah Aswaja, dan Informasi Organisasi Pemuda Nahdlatul Ulama Jombang',
    },
    {
      name: 'alamatSekretariat',
      label: 'Alamat Sekretariat',
      type: 'textarea',
      defaultValue: 'Gedung PCNU / Sekretariat PC GP Ansor Kabupaten Jombang, Jawa Timur',
    },
    {
      type: 'row',
      fields: [
        { name: 'emailRedaksi', label: 'Email Redaksi', type: 'email', defaultValue: 'redaksi@ansorjombang.org' },
        { name: 'whatsappRedaksi', label: 'WhatsApp Redaksi (628...)', type: 'text' },
      ],
    },
    {
      type: 'group',
      name: 'socialLinks',
      label: 'Media Sosial Resmi',
      fields: [
        { name: 'instagram', label: 'Instagram URL', type: 'text' },
        { name: 'facebook', label: 'Facebook URL', type: 'text' },
        { name: 'youtube', label: 'YouTube URL', type: 'text' },
        { name: 'tiktok', label: 'TikTok URL', type: 'text' },
      ],
    },
    {
      type: 'group',
      name: 'siappsGateway',
      label: 'Gateway Layanan SIApps',
      fields: [
        {
          name: 'playStoreUrl',
          label: 'Link Play Store SIApps',
          type: 'text',
          defaultValue: 'https://play.google.com/store/search?q=SIApps+GP+Ansor&c=apps',
        },
        {
          name: 'helpdeskUrl',
          label: 'Link Helpdesk / Lapor SIApps Jombang',
          type: 'text',
          admin: {
            placeholder: 'https://wa.me/628... atau https://s.id/laporsiapps',
          },
        },
        {
          name: 'panduanSingkat',
          label: 'Catatan Panduan KTA Digital',
          type: 'textarea',
          defaultValue:
            'Unduh aplikasi SIApps, daftar dengan NIK & nomor HP aktif, pilih menu Gabung Ansor, lalu konfirmasi verifikasi ke pengurus PAC setempat.',
        },
      ],
    },
  ],
}
