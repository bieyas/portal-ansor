import type { Metadata } from 'next'
import { FileText, Download } from 'lucide-react'
import { getDocuments } from '@/lib/cms'
import { PageHero } from '@/components/PageHero'
import { EditorialSidebar } from '@/components/EditorialSidebar'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Pusat Unduhan Dokumen Organisasi',
  description:
    'Unduh dokumen resmi PD/PRT, Peraturan Organisasi (PO), panduan logo GP Ansor & Banser, serta materi kaderisasi.',
}

export default async function DocumentsPage() {
  const docs = await getDocuments(50)

  return (
    <div className="max-w-7xl mx-auto px-4 py-6 sm:py-8 space-y-8">
      <PageHero
        eyebrow="Regulasi & Aset Resmi"
        title="Pusat Unduhan Dokumen Organisasi"
        description="Referensi resmi AD/ART, Peraturan Organisasi (PO), atribut logo, dan modul kaderisasi untuk seluruh PAC dan Ranting se-Kabupaten Jombang."
        breadcrumbs={[{ label: 'Pusat Unduhan' }]}
      />

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 grid grid-cols-1 md:grid-cols-2 gap-4 content-start">
          {docs.map((doc) => (
            <div
              key={doc.id}
              className="p-5 rounded-2xl border border-slate-200 bg-white shadow-2xs hover:border-ansor-primary/50 transition-colors flex flex-col justify-between gap-4"
            >
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-ansor-forest font-bold">
                    {doc.kategori}
                  </span>
                  <span className="text-slate-500 font-medium">Tahun {doc.tahun}</span>
                </div>
                <h2 className="text-base font-extrabold text-slate-900 flex items-start gap-2">
                  <FileText className="w-5 h-5 text-ansor-emerald shrink-0 mt-0.5" />
                  <span>{doc.title}</span>
                </h2>
                {doc.deskripsi && (
                  <p className="text-xs text-slate-600 leading-relaxed">{doc.deskripsi}</p>
                )}
              </div>

              {doc.downloadUrl ? (
                <a
                  href={doc.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-ansor-primary text-white text-xs font-bold hover:bg-ansor-forest transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  Unduh Dokumen
                </a>
              ) : (
                <span className="text-[11px] text-slate-500 italic pt-2 border-t border-slate-100">
                  File PDF/ZIP dapat diunggah melalui CMS Redaksi (/admin → Pusat Unduhan).
                </span>
              )}
            </div>
          ))}
        </div>

        <div className="lg:col-span-4">
          <EditorialSidebar />
        </div>
      </div>
    </div>
  )
}
