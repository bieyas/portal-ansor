import Link from 'next/link'
import { getPayload } from 'payload'
import config from '@payload-config'
import type { Where } from 'payload'
import { CalendarDays, MapPin, Plus } from 'lucide-react'
import { requireRedaksiUser } from '@/lib/redaksi-auth'
import { RedaksiShell } from '@/components/redaksi/RedaksiShell'
import { formatTanggalId } from '@/lib/cms'
import { extractId } from '@/access/roles'

export const dynamic = 'force-dynamic'

export default async function RedaksiAgendaPage() {
  const user = await requireRedaksiUser()
  const payload = await getPayload({ config })

  const scopeFilter: Where =
    user.role === 'super_admin' || user.role === 'redaktur' || user.scopeLevel === 'pc'
      ? {}
      : user.role === 'admin' && user.scopeLevel === 'pac' && user.pacId
        ? { pac: { equals: user.pacId } }
        : user.role === 'admin' && user.scopeLevel === 'pr' && user.rantingId
          ? { ranting: { equals: user.rantingId } }
          : { author: { equals: user.id } }

  const pendingWhere: Where =
    Object.keys(scopeFilter).length === 0
      ? { status: { equals: 'pending_review' } }
      : { and: [scopeFilter, { status: { equals: 'pending_review' } }] }

  const [eventsRes, pendRes] = await Promise.all([
    payload.find({
      collection: 'events',
      sort: '-tanggalMulai',
      limit: 40,
      depth: 0,
    }),
    payload.count({
      collection: 'posts',
      where: pendingWhere,
    }),
  ])

  const canEditEvent = (ev: { pac?: unknown; ranting?: unknown }): boolean => {
    if (user.role === 'super_admin' || user.role === 'redaktur') return true
    if (user.role === 'admin' && user.scopeLevel === 'pc') return true
    if (user.canManageEvents && user.scopeLevel === 'pc') return true
    const evPacId = extractId(ev.pac)
    const evRantingId = extractId(ev.ranting)
    if (user.role === 'admin' && user.scopeLevel === 'pac' && user.pacId) {
      return evPacId !== null && String(evPacId) === String(user.pacId)
    }
    if (user.role === 'admin' && user.scopeLevel === 'pr' && user.rantingId) {
      return evRantingId !== null && String(evRantingId) === String(user.rantingId)
    }
    return false
  }

  return (
    <RedaksiShell user={user} pendingCount={pendRes.totalDocs}>
      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-extrabold text-ansor-forest">Agenda &amp; Event</h1>
            <p className="text-xs text-slate-600 mt-0.5">
              Daftar jadwal PKD, PKL, Diklatsar Banser, Rutinan MDSRA, dan kegiatan cabang/PAC.
            </p>
          </div>
          {user.canManageEvents && (
            <Link
              href="/admin/collections/events/create"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-ansor-primary text-white font-bold text-xs hover:bg-ansor-forest transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span>Tambah Agenda</span>
            </Link>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {eventsRes.docs.map((ev) => {
            const editable = canEditEvent(ev)
            const cardContent = (
              <>
                <div className="flex items-center justify-between gap-2 text-xs">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-ansor-forest font-bold">
                      {ev.jenis}
                    </span>
                    {!editable && (
                      <span className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-500 text-[10px] font-semibold">
                        Lihat Saja
                      </span>
                    )}
                  </div>
                  <span className="inline-flex items-center gap-1 text-slate-500 shrink-0">
                    <CalendarDays className="w-3.5 h-3.5" />
                    {formatTanggalId(ev.tanggalMulai)}
                  </span>
                </div>
                <h2 className="text-base font-extrabold text-slate-900">{ev.title}</h2>
                <div className="text-xs text-slate-600 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span className="truncate">{ev.lokasi}</span>
                </div>
              </>
            )

            return editable ? (
              <Link
                key={ev.id}
                href={`/admin/collections/events/${ev.id}`}
                className="p-5 rounded-2xl bg-white border border-slate-200 hover:bg-emerald-50/40 hover:border-ansor-primary/50 transition-all space-y-2"
              >
                {cardContent}
              </Link>
            ) : (
              <div
                key={ev.id}
                className="p-5 rounded-2xl bg-slate-50/60 border border-slate-200 space-y-2"
              >
                {cardContent}
              </div>
            )
          })}
        </div>
      </div>
    </RedaksiShell>
  )
}
