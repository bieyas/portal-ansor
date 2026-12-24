import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, Inter, Amiri } from 'next/font/google'
import React from 'react'
import './globals.css'
import { Header } from '@/components/Header'
import { Footer } from '@/components/Footer'
import { getCategories, getSiteSettings } from '@/lib/cms'
import { getFormattedDates, getJombangPrayerTimes } from '@/lib/prayer-times'

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-plus-jakarta',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const amiri = Amiri({
  subsets: ['arabic'],
  weight: ['400', '700'],
  variable: '--font-amiri',
  display: 'swap',
})

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://ansorjombang.org'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: 'PC GP Ansor Kabupaten Jombang — Portal Berita, Khazanah & Organisasi',
    template: '%s | PC GP Ansor Jombang',
  },
  description:
    'Portal resmi Pimpinan Cabang Gerakan Pemuda Ansor Kabupaten Jombang. Menyajikan berita cabang, kabar 21 PAC & 306 Ranting, Banser, MDS Rijalul Ansor, Khutbah Jumat, dan khazanah Aswaja.',
  icons: {
    icon: '/favicon.png',
    apple: '/favicon.png',
  },
  alternates: {
    types: {
      'application/rss+xml': '/feed.xml',
    },
  },
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    url: siteUrl,
    siteName: 'PC GP Ansor Kabupaten Jombang',
  },
}

export default async function FrontendLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [categories, prayerTimes, settings] = await Promise.all([
    getCategories(),
    getJombangPrayerTimes(),
    getSiteSettings(),
  ])
  const dates = getFormattedDates()

  return (
    <html lang="id" className={`${plusJakarta.variable} ${inter.variable} ${amiri.variable}`}>
      <body className="min-h-screen flex flex-col bg-white text-slate-900">
        <Header categories={categories} prayerTimes={prayerTimes} dates={dates} />
        <main className="flex-1">{children}</main>
        <Footer categories={categories} settings={settings} />
      </body>
    </html>
  )
}
