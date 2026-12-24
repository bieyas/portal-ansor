export interface PrayerSchedule {
  lokasi: string
  tanggal: string
  subuh: string
  dzuhur: string
  ashar: string
  maghrib: string
  isya: string
}

const FALLBACK_JOMBANG: PrayerSchedule = {
  lokasi: 'Kab. Jombang',
  tanggal: '',
  subuh: '04:08',
  dzuhur: '11:36',
  ashar: '14:58',
  maghrib: '17:44',
  isya: '18:56',
}

/**
 * Mengambil jadwal shalat harian resmi Kabupaten Jombang (Kode Kemenag: 1607)
 * dengan caching 6 jam dan fallback aman jika API sedang tidak dapat dijangkau.
 */
export async function getJombangPrayerTimes(): Promise<PrayerSchedule> {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')

  try {
    const res = await fetch(`https://api.myquran.com/v2/sholat/jadwal/1607/${y}/${m}/${d}`, {
      next: { revalidate: 21600 },
      signal: AbortSignal.timeout(3500),
    })

    if (!res.ok) return FALLBACK_JOMBANG
    const json = (await res.json()) as {
      status?: boolean
      data?: {
        jadwal?: {
          tanggal?: string
          subuh?: string
          dzuhur?: string
          ashar?: string
          maghrib?: string
          isya?: string
        }
      }
    }

    const jadwal = json.data?.jadwal
    if (!json.status || !jadwal) return FALLBACK_JOMBANG

    return {
      lokasi: 'Kab. Jombang',
      tanggal: jadwal.tanggal || '',
      subuh: jadwal.subuh || FALLBACK_JOMBANG.subuh,
      dzuhur: jadwal.dzuhur || FALLBACK_JOMBANG.dzuhur,
      ashar: jadwal.ashar || FALLBACK_JOMBANG.ashar,
      maghrib: jadwal.maghrib || FALLBACK_JOMBANG.maghrib,
      isya: jadwal.isya || FALLBACK_JOMBANG.isya,
    }
  } catch {
    return FALLBACK_JOMBANG
  }
}

export function getFormattedDates(): { gregorian: string; hijri: string } {
  const now = new Date()
  const gregorian = new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'Asia/Jakarta',
  }).format(now)

  let hijri = ''
  try {
    hijri = new Intl.DateTimeFormat('id-ID-u-ca-islamic', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      timeZone: 'Asia/Jakarta',
    }).format(now)
  } catch {
    hijri = ''
  }

  return { gregorian, hijri }
}
