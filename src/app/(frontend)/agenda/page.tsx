import type { Metadata } from 'next'
import { CalendarDays, MapPin, Building2, ExternalLink } from 'lucide-react'
import { formatTanggalId, getEvents } from '@/lib/cms'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Agenda Kegiatan & Kaderisasi',
  description:
    'Jadwal terbaru PKD, PKL, Diklatsar Banser, Rutinan MDS Rijalul Ansor, dan kegiatan PC/PAC GP Ansor Kabupaten Jombang.',
}

export default async function AgendaPage() {
  const events = await getEvents(30)

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-6">
      <div className="border-b-2 border-ansor-primary pb-4">
        <span className="text-xs font-bold uppercase tracking-wider text-ansor-emerald">
          Kaderisasi &amp; Kegiatan
        </span>
        <h1 className="text-2xl sm:text-3xl font-extrabold text-ansor-forest mt-1">
          Agenda PC &amp; PAC GP Ansor Jombang
        </h1>
        <p className="text-sm text-slate-600 mt-1.5">
          Informasi jadwal Pelatihan Kepemimpinan Dasar (PKD), PKL, Diklatsar Banser, dan rutinan
          MDS Rijalul Ansor.
        </p>
      </div>

      <div className="space-y-4">
        {events.map((ev) => (
          <article
            key={ev.id}
            className="p-5 sm:p-6 rounded-2xl border border-slate-200 bg-white hover:border-ansor-primary/50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
          >
            <div className="space-y-2">
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-ansor-forest font-bold">
                  {ev.jenis}
                </span>
                <span className="inline-flex items-center gap-1 text-slate-600 font-medium">
                  <CalendarDays className="w-3.5 h-3.5 text-ansor-emerald" />
                  {formatTanggalId(ev.tanggalMulai)}
                </span>
              </div>
              <h2 className="text-lg font-extrabold text-slate-900">{ev.title}</h2>
              {ev.deskripsi && <p className="text-sm text-slate-600">{ev.deskripsi}</p>}
              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 pt-1">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400" />
                  {ev.lokasi}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Building2 className="w-3.5 h-3.5 text-slate-400" />
                  {ev.penyelenggara}
                </span>
              </div>
            </div>

            {ev.linkPendaftaran && (
              <a
                href={ev.linkPendaftaran}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-ansor-primary text-white text-xs font-bold hover:bg-ansor-forest shrink-0"
              >
                Daftar / Info
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </article>
        ))}
      </div>
    </div>
  )
}
