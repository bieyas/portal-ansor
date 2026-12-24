# Panduan Cutover Zero-Downtime ke `https://ansorjombang.org`

Dokumen ini menjelaskan langkah memindahkan `https://ansorjombang.org` dari static `landing-page` (port `3690`) ke **Portal Website PC GP Ansor Jombang** (`portal-web`, port internal `3694`) tanpa mengubah konfigurasi Cloudflare Tunnel / proxy luar.

---

## Tahap 1 — Persiapan Database PostgreSQL (Sekali Saja)

1. Edit password pada `deploy/setup-database.sql`, lalu jalankan:
   ```bash
   sudo -u postgres psql -f /home/aufanet/ansor/portal-web/deploy/setup-database.sql
   ```
   *(Database `ansor_portal` terpisah sepenuhnya dari database `konfercab`, sehingga aman dan tidak saling mengganggu).*

---

## Tahap 2 — Clone, Konfigurasi `.env`, Seed & Uji di Port `3694`

```bash
git clone https://github.com/bieyas/portal-ansor.git /home/aufanet/ansor/portal-web
cd /home/aufanet/ansor/portal-web

cp .env.example .env
nano .env
```

Isi minimal `.env` produksi:
```env
NEXT_PUBLIC_SITE_URL=https://ansorjombang.org
DATABASE_URL=postgresql://ansor_portal_user:PASSWORD_ANDA@127.0.0.1:5432/ansor_portal
PAYLOAD_SECRET=buat_string_acak_minimal_32_karakter_dengan_openssl_rand_hex_32
PORT=3694
SEED_ADMIN_EMAIL=admin@ansorjombang.org
SEED_ADMIN_PASSWORD=GantiPasswordAdminKuat2026!
```

> Tips generate secret: `openssl rand -hex 32`

Lalu install, seed data **21 PAC & 306 Ranting**, build, dan jalankan PM2:
```bash
pnpm install
pnpm seed
pnpm build
mkdir -p logs
pm2 start ecosystem.config.cjs --env production
pm2 save
```

**Uji coba dulu sebelum cutover:**
- Buka `http://192.168.3.250:3694` (pastikan Beranda, Direktori 21 PAC, dan `/admin` bisa dibuka & login).
- Pada tahap ini, `https://ansorjombang.org` masih menampilkan `landing-page` lama (0 downtime).

---

## Tahap 3 — Cutover Nginx (`landing-page` → `portal-web`)

```bash
# 1. Backup konfigurasi Nginx lama
sudo cp /etc/nginx/sites-available/ansorjombang.conf /etc/nginx/sites-available/ansorjombang.conf.bak

# 2. Pasang konfigurasi Nginx portal baru (tetap listen di port 3690)
sudo cp /home/aufanet/ansor/portal-web/deploy/nginx-ansorjombang.conf /etc/nginx/sites-available/ansorjombang.conf

# 3. Uji sintaks Nginx & reload tanpa downtime
sudo nginx -t
sudo systemctl reload nginx
```

Sekarang buka **`https://ansorjombang.org`** dan **`https://ansorjombang.org/admin`**!

---

## Rollback Cepat (Jika Diperlukan)

Jika sewaktu-waktu ingin kembali ke `landing-page` lama dalam hitungan detik:
```bash
sudo cp /etc/nginx/sites-available/ansorjombang.conf.bak /etc/nginx/sites-available/ansorjombang.conf
sudo nginx -t && sudo systemctl reload nginx
```

---

## Update Rutin dari GitHub

Setiap ada pembaruan kode di GitHub (`main`), cukup jalankan di server:
```bash
cd /home/aufanet/ansor/portal-web && bash deploy/deploy.sh
```
