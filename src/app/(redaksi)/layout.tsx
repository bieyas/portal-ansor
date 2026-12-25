import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, Inter, Amiri } from 'next/font/google'
import React from 'react'
import '../(frontend)/globals.css'

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['500', '600', '700', '800'],
  variable: '--font-plus-jakarta',
  display: 'swap',
})

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
})

const amiri = Amiri({
  subsets: ['arabic'],
  weight: ['400', '700'],
  variable: '--font-amiri',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'Ruang Redaksi — PC GP Ansor Jombang',
    template: '%s | Ruang Redaksi Ansor Jombang',
  },
  description:
    'Ruang kerja Redaktur dan Kontributor portal berita PC GP Ansor Kabupaten Jombang.',
  icons: {
    icon: '/favicon.png',
    apple: '/favicon.png',
  },
}

export default function RedaksiRootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="id" className={`${plusJakarta.variable} ${inter.variable} ${amiri.variable}`}>
      <body className="min-h-screen bg-[#f4f7f5] text-slate-900 antialiased">
        {children}
      </body>
    </html>
  )
}
