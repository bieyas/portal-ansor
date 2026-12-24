# Portal Website PC GP Ansor Kabupaten Jombang

Portal berita editorial, khazanah Aswaja & Khutbah Jumat, serta direktori organisasi **21 PAC Kecamatan dan 306 Pimpinan Ranting (302 Desa & 4 Kelurahan)** se-Kabupaten Jombang.

Dibangun dengan **Next.js 15 (App Router) + Payload CMS v3 + PostgreSQL + Tailwind CSS** agar memiliki arsitektur dan performa setara `nu.or.id`, namun berjalan dalam **1 proses Node.js/PM2** yang ringan di server Ubuntu sendiri.

---

## Fitur Utama

1. **Portal Berita Editorial ala `nu.or.id`:**
   - Hero Headline Utama, Sorotan Terkini, Berita Terkini, **Terpopuler**, **Pilihan Editor**, dan **Khutbah Jumat** (mendukung teks Arab RTL).
   - Widget **Jadwal Shalat Kabupaten Jombang** otomatis harian & kalender Hijriyah.
   - Tombol **Bagikan ke WhatsApp**, Salin Tautan, dan Cetak (khusus Khutbah).
   - SEO lengkap (`generateMetadata`, OpenGraph, JSON-LD `NewsArticle`, `sitemap.xml`, `robots.txt`).
2. **CMS Redaksi Built-in (`/admin`) dengan RBAC 3 Level:**
   - `super_admin`: Akses penuh pengaturan situs, user, dan data wilayah.
   - `editor`: Review, edit, dan publikasi kiriman berita, atur Headline & Pilihan Editor.
   - `contributor_pac`: Terikat ke PAC kecamatan masing-masing; hanya bisa mengirim *draft* / *pending_review* (tidak bisa langsung *publish*).
3. **Direktori 21 PAC & 306 Ranting:**
   - Pencarian & filter interaktif per kecamatan/desa/kelurahan.
   - Halaman profil masing-masing PAC yang otomatis menampilkan daftar ranting dan berita kegiatan PAC terkait.
4. **Agenda Kaderisasi, Pusat Unduhan, & Gateway SIApps:**
   - Kalender PKD/PKL/Diklatsar/MDSRA, Pusat Unduhan AD/ART/PO/Logo, dan blok informasi KTA Digital SIApps.

---

## Menjalankan Secara Lokal (Development)

1. Salin file environment:
   ```bash
   cp .env.example .env
   ```
   Sesuaikan `DATABASE_URL` (PostgreSQL) dan `PAYLOAD_SECRET`.
   *(Catatan: Tanpa PostgreSQL pun, tampilan frontend tetap dapat dipratinjau menggunakan data sampel & data asli 21 PAC/306 Ranting).*

2. Install dependensi:
   ```bash
   pnpm install
   ```

3. Seed akun Super Admin, 8 Rubrik Utama, serta **21 PAC & 306 Ranting** (saat PostgreSQL sudah aktif):
   ```bash
   pnpm seed
   ```

4. Jalankan development server:
   ```bash
   pnpm dev
   ```
   - Website Publik: `http://localhost:3694`
   - Panel CMS Redaksi: `http://localhost:3694/admin`

---

## Deployment ke Server Ubuntu (GitHub + PM2 + Nginx)

```bash
# 1. Tarik kode dari GitHub
git clone <URL_REPO_GITHUB> /home/aufanet/ansor/portal-web
cd /home/aufanet/ansor/portal-web

# 2. Siapkan .env produksi (PostgreSQL & PAYLOAD_SECRET)
cp .env.example .env
nano .env

# 3. Install & build produksi
pnpm install
pnpm seed   # hanya dijalankan pertama kali untuk isi 21 PAC & 306 Ranting + Admin
pnpm build

# 4. Jalankan dengan PM2
mkdir -p logs
pm2 start ecosystem.config.cjs --env production
pm2 save
```

Untuk update rutin dari GitHub di server:
```bash
git pull origin main && pnpm install && pnpm build && pm2 reload ansor-portal
```

Konfigurasi reverse proxy Nginx tersedia di `deploy/nginx-ansorjombang.conf`.
