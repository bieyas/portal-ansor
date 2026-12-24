import wilayahData from '../data/wilayah-jombang.json'

export interface PortalCategory {
  id: string
  name: string
  slug: string
  description?: string
  order: number
  showInNavbar: boolean
}

export interface PortalPost {
  id: string
  title: string
  slug: string
  excerpt: string
  category: { name: string; slug: string }
  pac?: { name: string; slug: string } | null
  featuredImageUrl?: string | null
  imageCaption?: string | null
  arabicOpening?: string | null
  content?: unknown
  plainParagraphs?: string[]
  publishedAt: string
  views: number
  isHeadline: boolean
  isEditorsPick: boolean
  authorName: string
  editorName: string
}

export interface PortalRanting {
  code: string
  name: string
  tipe: 'DESA' | 'KELURAHAN'
  ketua?: string
  sekretaris?: string
  statusSk: string
  hasSk?: boolean
}

export interface PortalPac {
  id: string
  name: string
  slug: string
  kodeWilayah: string
  postalCode?: string
  totalRanting: number
  ketua?: string
  sekretaris?: string
  kasatkoryon?: string
  ketuaMdsra?: string
  statusSk: string
  nomorSk?: string
  skEndDate?: string
  alamatSekretariat?: string
  hasContact?: boolean
  instagram?: string
  jumlahKaderSiapps?: number
  rantingList: PortalRanting[]
}

export interface PortalEvent {
  id: string
  title: string
  jenis: string
  tanggalMulai: string
  tanggalSelesai?: string | null
  lokasi: string
  penyelenggara: string
  deskripsi?: string
  linkPendaftaran?: string
}

export interface PortalDocument {
  id: string
  title: string
  kategori: string
  tahun: number
  deskripsi?: string
  downloadUrl?: string
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
}

export const SAMPLE_CATEGORIES: PortalCategory[] = [
  { id: '1', name: 'Kabar Cabang', slug: 'kabar-cabang', description: 'Berita resmi kegiatan dan kebijakan PC GP Ansor Kabupaten Jombang.', order: 1, showInNavbar: true },
  { id: '2', name: 'PAC & Ranting', slug: 'pac-ranting', description: 'Liputan kegiatan dari 21 PAC dan 306 Ranting se-Kabupaten Jombang.', order: 2, showInNavbar: true },
  { id: '3', name: 'Banser', slug: 'banser', description: 'Informasi Satkorcab, Satkoryon, Diklatsar, dan pengabdian Banser Jombang.', order: 3, showInNavbar: true },
  { id: '4', name: 'MDS Rijalul Ansor', slug: 'mds-rijalul-ansor', description: 'Majelis Dzikir dan Sholawat Rijalul Ansor serta tradisi keislaman Aswaja.', order: 4, showInNavbar: true },
  { id: '5', name: 'Aswaja', slug: 'aswaja', description: 'Kajian keislaman Ahlussunnah wal Jamaah An-Nahdliyah.', order: 5, showInNavbar: true },
  { id: '6', name: 'Khutbah', slug: 'khutbah', description: 'Kumpulan teks Khutbah Jumat dan Hari Raya.', order: 6, showInNavbar: true },
  { id: '7', name: 'Opini', slug: 'opini', description: 'Esai, gagasan, dan pemikiran kader muda NU Kabupaten Jombang.', order: 7, showInNavbar: true },
  { id: '8', name: 'Tokoh & Pesantren', slug: 'tokoh-pesantren', description: 'Biografi ulama, muassis NU, dan khazanah pesantren di Jombang.', order: 8, showInNavbar: false },
]

export const SAMPLE_POSTS: PortalPost[] = [
  {
    id: 'p1',
    title: 'PC GP Ansor Jombang Matangkan Konsolidasi 21 PAC dan 306 Ranting Menuju Penguatan Kaderisasi Digital',
    slug: 'konsolidasi-21-pac-dan-306-ranting-kaderisasi-digital',
    excerpt: 'Pimpinan Cabang GP Ansor Kabupaten Jombang menggelar rapat koordinasi lintas kecamatan guna menyelaraskan tata kelola organisasi, kaderisasi, dan publikasi media Aswaja.',
    category: { name: 'Kabar Cabang', slug: 'kabar-cabang' },
    pac: { name: 'Jombang', slug: 'jombang' },
    publishedAt: '2026-12-23T08:00:00.000Z',
    views: 1842,
    isHeadline: true,
    isEditorsPick: true,
    authorName: 'Tim Media PC GP Ansor Jombang',
    editorName: 'Redaksi Ansor Jombang',
    plainParagraphs: [
      'JOMBANG — Pimpinan Cabang (PC) Gerakan Pemuda Ansor Kabupaten Jombang terus memperkuat konsolidasi organisasi hingga tingkat basis. Melalui forum koordinasi bersama 21 Pimpinan Anak Cabang (PAC), PC GP Ansor Jombang menegaskan pentingnya penataan administrasi dan publikasi media yang terukur.',
      'Ketua PC GP Ansor Jombang menyampaikan bahwa kekuatan Ansor di Kota Santri bertumpu pada soliditas 306 Pimpinan Ranting di desa dan kelurahan. Oleh karena itu, seluruh PAC didorong aktif melaporkan kegiatan kaderisasi, majelis dzikir, serta pengabdian sosial masyarakat melalui portal resmi cabang.',
      'Selain penguatan media dakwah digital, pertemuan tersebut juga membahas sinkronisasi pendataan kader melalui aplikasi SIApps serta jadwal pelaksanaan PKD dan Diklatsar Banser terpadu pada semester mendatang.',
    ],
  },
  {
    id: 'p2',
    title: 'Khutbah Jumat: Meneladani Semangat Khidmah Pemuda dalam Menjaga Ukhuwah dan Kemaslahatan Umat',
    slug: 'khutbah-jumat-meneladani-semangat-khidmah-pemuda',
    excerpt: 'Naskah Khutbah Jumat lengkap dengan muqaddimah Arab, dalil Al-Qur’an, dan pesan praktis peran generasi muda dalam merawat harmoni sosial.',
    category: { name: 'Khutbah', slug: 'khutbah' },
    publishedAt: '2026-12-22T04:30:00.000Z',
    views: 2390,
    isHeadline: false,
    isEditorsPick: true,
    authorName: 'Tim MDS Rijalul Ansor Jombang',
    editorName: 'Redaksi Khazanah',
    arabicOpening:
      'اَلْحَمْدُ لِلّٰهِ الَّذِيْ أَرْسَلَ رَسُوْلَهُ بِالْهُدَى وَدِيْنِ الْحَقِّ لِيُظْهِرَهُ عَلَى الدِّيْنِ كُلِّهِ، أَشْهَدُ أَنْ لَا إِلٰهَ إِلَّا اللّٰهُ وَحْدَهُ لَا شَرِيْكَ لَهُ، وَأَشْهَدُ أَنَّ مُحَمَّدًا عَبْدُهُ وَرَسُوْلُهُ. اَللّٰهُمَّ صَلِّ وَسَلِّمْ عَلَى سَيِّدِنَا مُحَمَّدٍ وَعَلَى آلِهِ وَصَحْبِهِ أَجْمَعِيْنَ.',
    plainParagraphs: [
      'Ma’asyiral Muslimin rahimakumullah, marilah kita senantiasa meningkatkan ketakwaan kepada Allah SWT dengan menjalankan segala perintah-Nya dan menjauhi segala larangan-Nya. Ketakwaan merupakan bekal paling utama bagi setiap mukmin, baik dalam kehidupan pribadi maupun bermasyarakat.',
      'Sidang Jumat yang dirahmati Allah, sejarah peradaban Islam mencatat bahwa kaum muda selalu berada di garda depan dalam menegakkan nilai-nilai kebaikan, keilmuan, dan pelayanan sosial. Para ulama pesantren mengajarkan bahwa kemuliaan seorang pemuda diukur dari ilmu yang diamalkan dan khidmahnya kepada sesama.',
      'Di tengah derasnya arus informasi hari ini, mari kita jaga lisan, jari, dan hati kita agar senantiasa menebarkan kesejukan, mempererat ukhuwah Islamiyah, ukhuwah wathaniyah, dan ukhuwah basyariyah demi kemaslahatan bersama.',
    ],
  },
  {
    id: 'p3',
    title: 'Satkorcab Banser Jombang Siagakan Personel Pengamanan Haul Masyayikh dan Pengajian Akbar',
    slug: 'satkorcab-banser-jombang-pengamanan-haul-masyayikh',
    excerpt: 'Ratusan personel Banser dari berbagai Satkoryon dikerahkan guna memastikan kelancaran lalu lintas, keamanan jamaah, dan layanan posko kesehatan.',
    category: { name: 'Banser', slug: 'banser' },
    pac: { name: 'Diwek', slug: 'diwek' },
    publishedAt: '2026-12-21T10:15:00.000Z',
    views: 1410,
    isHeadline: true,
    isEditorsPick: false,
    authorName: 'Humas Satkorcab Banser Jombang',
    editorName: 'Redaksi Ansor Jombang',
    plainParagraphs: [
      'DIWEK — Satuan Koordinasi Cabang (Satkorcab) Banser Kabupaten Jombang menggelar apel kesiapsiagaan pengamanan kegiatan keagamaan dan Haul Masyayikh di kawasan pesantren Diwek.',
      'Koordinasi dilakukan bersama aparat kepolisian, panitia lokal, serta jajaran Satkoryon Banser lintas kecamatan untuk mengatur rekayasa arus lalu lintas dan area parkir jamaah yang datang dari berbagai daerah.',
    ],
  },
  {
    id: 'p4',
    title: 'PAC GP Ansor Mojoagung Sukses Gelar PKD Angkatan Baru, Cetak Kader Militan Berwawasan Aswaja',
    slug: 'pac-gp-ansor-mojoagung-gelar-pkd-angkatan-baru',
    excerpt: 'Sebanyak 75 peserta dari berbagai ranting mengikuti Pelatihan Kepemimpinan Dasar selama tiga hari dengan materi ke-NU-an, ke-Ansor-an, dan analisis sosial.',
    category: { name: 'PAC & Ranting', slug: 'pac-ranting' },
    pac: { name: 'Mojoagung', slug: 'mojoagung' },
    publishedAt: '2026-12-20T09:00:00.000Z',
    views: 980,
    isHeadline: true,
    isEditorsPick: false,
    authorName: 'Kontributor PAC Mojoagung',
    editorName: 'Redaksi Ansor Jombang',
    plainParagraphs: [
      'MOJOAGUNG — Pimpinan Anak Cabang (PAC) GP Ansor Kecamatan Mojoagung sukses menyelenggarakan Pelatihan Kepemimpinan Dasar (PKD) yang diikuti puluhan pemuda utusan Pimpinan Ranting se-Kecamatan Mojoagung.',
      'Instruktur dari PC GP Ansor Jombang menekankan bahwa PKD bukan sekadar seremoni pengkaderan, melainkan gerbang awal pengabdian nyata kader di tengah masyarakat desa masing-masing.',
    ],
  },
  {
    id: 'p5',
    title: 'Rutinan MDS Rijalul Ansor Peterongan Hidupkan Tradisi Pembacaan Maulid dan Kajian Kitab Kuning',
    slug: 'rutinan-mds-rijalul-ansor-peterongan-kajian-kitab',
    excerpt: 'Ratusan kader dan jamaah memadati serambi masjid desa dalam majelis dzikir, sholawat, dan bahsul masail ringan seputar ibadah sehari-hari.',
    category: { name: 'MDS Rijalul Ansor', slug: 'mds-rijalul-ansor' },
    pac: { name: 'Peterongan', slug: 'peterongan' },
    publishedAt: '2026-12-19T14:20:00.000Z',
    views: 875,
    isHeadline: false,
    isEditorsPick: true,
    authorName: 'Kontributor PAC Peterongan',
    editorName: 'Redaksi Khazanah',
    plainParagraphs: [
      'PETERONGAN — Majelis Dzikir dan Sholawat (MDS) Rijalul Ansor PAC Peterongan kembali menggelar rutinan bulanan secara bergilir di tingkat ranting.',
      'Selain pembacaan shalawat dan tahlil, forum ini diisi kajian fiqih keseharian yang merujuk pada kitab-kitab mu’tabarah pesantren sehingga mudah dipahami oleh kalangan pemuda.',
    ],
  },
  {
    id: 'p6',
    title: 'Merawat Kemandirian Ekonomi Pemuda Desa: Peluang Sinergi Ranting Ansor dan UMKM Jombang',
    slug: 'opini-kemandirian-ekonomi-pemuda-desa-umkm-jombang',
    excerpt: 'Jaringan 306 ranting bukan hanya kekuatan sosial-keagamaan, tetapi juga ekosistem pasar dan kolaborasi usaha produktif bagi kader muda NU.',
    category: { name: 'Opini', slug: 'opini' },
    publishedAt: '2026-12-18T07:45:00.000Z',
    views: 1120,
    isHeadline: false,
    isEditorsPick: true,
    authorName: 'M. Syafi’i, Kader Ansor Jombang',
    editorName: 'Redaksi Opini',
    plainParagraphs: [
      'Kabupaten Jombang memiliki modal sosial yang sangat besar: ribuan santri, ratusan pesantren, dan jaringan kader muda Nahdlatul Ulama yang tersebar merata di 302 desa dan 4 kelurahan.',
      'Jika setiap Pimpinan Anak Cabang memetakan potensi produk unggulan kadernya—mulai dari pertanian, kuliner, konveksi, hingga jasa digital—maka kemandirian organisasi akan tumbuh secara organik dari bawah.',
    ],
  },
]

export const SAMPLE_EVENTS: PortalEvent[] = [
  {
    id: 'e1',
    title: 'Pelatihan Kepemimpinan Dasar (PKD) Terpadu Zona Tengah',
    jenis: 'PKD',
    tanggalMulai: '2027-01-16T08:00:00.000Z',
    lokasi: 'PP. Mamba’ul Ma’arif / Wilayah Jombang',
    penyelenggara: 'PC GP Ansor Kabupaten Jombang',
    deskripsi: 'Kaderisasi formal tingkat dasar bagi pemuda NU utusan PAC dan Ranting.',
  },
  {
    id: 'e2',
    title: 'Diklatsar Banser Angkatan XXIV Satkorcab Jombang',
    jenis: 'Diklatsar',
    tanggalMulai: '2027-01-29T13:00:00.000Z',
    lokasi: 'Kecamatan Bareng, Kabupaten Jombang',
    penyelenggara: 'Satkorcab Banser Jombang',
    deskripsi: 'Pendidikan dan Latihan Dasar Barisan Ansor Serbaguna untuk membentuk kader tangguh dan disiplin.',
  },
  {
    id: 'e3',
    title: 'Majelis Dzikir & Sholawat Rijalul Ansor Selapanan Cabang',
    jenis: 'Rutinan MDSRA',
    tanggalMulai: '2027-02-05T19:30:00.000Z',
    lokasi: 'Masjid Agung / Sekretariat PC GP Ansor Jombang',
    penyelenggara: 'MDS Rijalul Ansor PC Jombang',
    deskripsi: 'Pembacaan Maulid, Tahlil, dan kajian kitab Aswaja terbuka untuk kader dan masyarakat.',
  },
]

export const SAMPLE_DOCUMENTS: PortalDocument[] = [
  {
    id: 'd1',
    title: 'Peraturan Dasar & Peraturan Rumah Tangga (PD/PRT) GP Ansor',
    kategori: 'AD/ART',
    tahun: 2025,
    deskripsi: 'Dokumen konstitusi resmi Gerakan Pemuda Ansor sebagai pedoman penyelenggaraan organisasi.',
  },
  {
    id: 'd2',
    title: 'Peraturan Organisasi (PO) tentang Tata Kerja & Administrasi',
    kategori: 'PO & Regulasi',
    tahun: 2025,
    deskripsi: 'Pedoman surat-menyurat, stempel, pengajuan SK PAC/Ranting, dan tata laksana permusyawaratan.',
  },
  {
    id: 'd3',
    title: 'Panduan Logo Resmi GP Ansor, Banser, & MDS Rijalul Ansor (Vector/PNG)',
    kategori: 'Logo & Atribut',
    tahun: 2026,
    deskripsi: 'Aset identitas visual resmi resolusi tinggi untuk kebutuhan spanduk, banner, dan media PAC/Ranting.',
  },
  {
    id: 'd4',
    title: 'Silabus & Modul Materi Pelatihan Kepemimpinan Dasar (PKD)',
    kategori: 'Materi Kaderisasi',
    tahun: 2026,
    deskripsi: 'Panduan kurikulum kaderisasi tingkat dasar bagi panitia dan instruktur PAC.',
  },
]

export function getStaticPacWithRanting(): PortalPac[] {
  const districts = wilayahData as Array<{
    code: string
    name: string
    postalCode?: string
    totalVillages: number
    villages: Array<{
      code: string
      name: string
      type: 'DESA' | 'KELURAHAN'
    }>
  }>

  return districts.map((dist) => ({
    id: dist.code,
    name: dist.name,
    slug: slugify(dist.name),
    kodeWilayah: dist.code,
    postalCode: dist.postalCode,
    totalRanting: dist.totalVillages,
    statusSk: 'Aktif',
    rantingList: dist.villages.map((v) => ({
      code: v.code,
      name: v.name,
      tipe: v.type,
      statusSk: 'Aktif',
    })),
  }))
}
