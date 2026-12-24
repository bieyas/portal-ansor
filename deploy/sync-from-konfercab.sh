#!/usr/bin/env bash
# ==============================================================================
# Sinkronisasi Data Organisasi Satu Arah: ansor_konfercab_prod -> ansor_portal
# Dijalankan LANGSUNG di server Ubuntu (data sensitif tidak pernah keluar server).
#
# Penggunaan:
#   bash deploy/sync-from-konfercab.sh
#
# Yang diimpor:
#   - Status SK, Nomor SK, Masa Berlaku, Pengurus (Ketua/Sekretaris/Kasat/MDSRA)
#     untuk 21 PAC & 306 Ranting (kontak pimpinan terkunci privat via FieldAccess).
#   - Data internal kader (349 peserta/delegasi termasuk NIK/KTA/HP/Email)
#     ke tabel privat `kader` (hanya Superadmin & Admin wilayah terkait).
#   - Metadata 921 arsip dokumen (SK/Mandat/KTA/Pas Foto) ke tabel privat
#     `org_archives` (file asli tetap di lokasi privat Konfercab).
#   - Arsip event Konfercab X ke tabel `events`.
#
# Yang DIKECUALIKAN demi keamanan autentikasi:
#   - users.password_hash, sessions, password_reset_requests, audit_logs.
# ==============================================================================

set -euo pipefail

SRC_DB="ansor_konfercab_prod"
DST_DB="ansor_portal"
TMP_DIR="$(mktemp -d)"
sudo chown postgres:postgres "$TMP_DIR"
sudo chmod 700 "$TMP_DIR"
trap 'sudo rm -rf "$TMP_DIR"' EXIT

echo "▶ [1/4] Mengekspor data organisasi dari ${SRC_DB} (read-only)..."

sudo -u postgres psql -d "$SRC_DB" -c "\copy (
  SELECT d.code, o.status, o.sk_number, o.sk_start_date, o.sk_end_date, o.leader_phone,
         COALESCE(NULLIF(o.leader_name, ''), (
           SELECT p.full_name FROM delegation_members dm
           JOIN delegations dl ON dl.id = dm.delegation_id
           JOIN participants p ON p.id = dm.participant_id
           WHERE dl.organization_id = o.id AND dm.role = 'LEADER' LIMIT 1
         )) AS ketua,
         COALESCE(NULLIF(o.secretary_name, ''), (
           SELECT p.full_name FROM delegation_members dm
           JOIN delegations dl ON dl.id = dm.delegation_id
           JOIN participants p ON p.id = dm.participant_id
           WHERE dl.organization_id = o.id AND dm.role = 'SECRETARY' LIMIT 1
         )) AS sekretaris,
         COALESCE(NULLIF(o.kasat_banser_name, ''), (
           SELECT p.full_name FROM delegation_members dm
           JOIN delegations dl ON dl.id = dm.delegation_id
           JOIN participants p ON p.id = dm.participant_id
           WHERE dl.organization_id = o.id AND dm.role = 'KASAT_BANSER' LIMIT 1
         )) AS kasatkoryon,
         (
           SELECT p.full_name FROM delegation_members dm
           JOIN delegations dl ON dl.id = dm.delegation_id
           JOIN participants p ON p.id = dm.participant_id
           WHERE dl.organization_id = o.id AND dm.role = 'KETUA_MDS' LIMIT 1
         ) AS ketua_mdsra
  FROM organizations o
  JOIN districts d ON d.id = o.district_id
  WHERE o.level = 'PAC'
) TO '${TMP_DIR}/pac.csv' WITH CSV HEADER"

sudo -u postgres psql -d "$SRC_DB" -c "\copy (
  SELECT v.code, o.status, o.sk_number, o.sk_end_date, o.leader_phone,
         COALESCE(NULLIF(o.leader_name, ''), (
           SELECT p.full_name FROM delegation_members dm
           JOIN delegations dl ON dl.id = dm.delegation_id
           JOIN participants p ON p.id = dm.participant_id
           WHERE dl.organization_id = o.id AND dm.role = 'LEADER' LIMIT 1
         )) AS ketua,
         COALESCE(NULLIF(o.secretary_name, ''), (
           SELECT p.full_name FROM delegation_members dm
           JOIN delegations dl ON dl.id = dm.delegation_id
           JOIN participants p ON p.id = dm.participant_id
           WHERE dl.organization_id = o.id AND dm.role = 'SECRETARY' LIMIT 1
         )) AS sekretaris
  FROM organizations o
  JOIN villages v ON v.id = o.village_id
  WHERE o.level = 'PR'
) TO '${TMP_DIR}/pr.csv' WITH CSV HEADER"

sudo -u postgres psql -d "$SRC_DB" -c "\copy (
  SELECT p.id AS external_id, p.full_name,
         COALESCE((SELECT dm.role::text FROM delegation_members dm WHERE dm.participant_id = p.id LIMIT 1), 'MEMBER') AS jabatan,
         p.nik, p.kta_number, p.phone, p.email, p.gender::text,
         d.code AS district_code, v.code AS village_code
  FROM participants p
  JOIN organizations o ON o.id = p.organization_id
  LEFT JOIN districts d ON d.id = o.district_id
  LEFT JOIN villages v ON v.id = o.village_id
) TO '${TMP_DIR}/kader.csv' WITH CSV HEADER"

sudo -u postgres psql -d "$SRC_DB" -c "\copy (
  SELECT doc.id AS external_id, doc.category::text, doc.file_name, doc.file_path, doc.mime_type, doc.file_size,
         d.code AS district_code, v.code AS village_code, doc.participant_id AS kader_ext_id
  FROM documents doc
  LEFT JOIN organizations o ON o.id = doc.organization_id
  LEFT JOIN districts d ON d.id = o.district_id
  LEFT JOIN villages v ON v.id = o.village_id
) TO '${TMP_DIR}/archives.csv' WITH CSV HEADER"

sudo chmod 600 "${TMP_DIR}"/*.csv || true

echo "▶ [2/4] Mengimpor ke tabel organisasi & privat pada ${DST_DB}..."

sudo -u postgres psql -v ON_ERROR_STOP=1 -d "$DST_DB" <<SQL
-- Staging tables (otomatis hilang setelah sesi selesai)
CREATE TEMP TABLE tmp_pac (
  code text, status text, sk_number text, sk_start_date text, sk_end_date text,
  leader_phone text, ketua text, sekretaris text, kasatkoryon text, ketua_mdsra text
);
\copy tmp_pac FROM '${TMP_DIR}/pac.csv' WITH CSV HEADER

UPDATE pac p
SET status_sk = CASE WHEN t.status = 'ACTIVE' THEN 'Aktif'::enum_pac_status_sk ELSE 'Proses'::enum_pac_status_sk END,
    nomor_sk = NULLIF(t.sk_number, ''),
    sk_start_date = NULLIF(t.sk_start_date, '')::timestamptz,
    sk_end_date = NULLIF(t.sk_end_date, '')::timestamptz,
    whatsapp = COALESCE(NULLIF(t.leader_phone, ''), p.whatsapp),
    ketua = COALESCE(NULLIF(t.ketua, ''), p.ketua),
    sekretaris = COALESCE(NULLIF(t.sekretaris, ''), p.sekretaris),
    kasatkoryon = COALESCE(NULLIF(t.kasatkoryon, ''), p.kasatkoryon),
    ketua_mdsra = COALESCE(NULLIF(t.ketua_mdsra, ''), p.ketua_mdsra),
    updated_at = NOW()
FROM tmp_pac t
WHERE p.kode_wilayah = t.code;

CREATE TEMP TABLE tmp_pr (
  code text, status text, sk_number text, sk_end_date text,
  leader_phone text, ketua text, sekretaris text
);
\copy tmp_pr FROM '${TMP_DIR}/pr.csv' WITH CSV HEADER

-- Reset status default ranting yang belum terdaftar di Konfercab menjadi 'Belum'
UPDATE ranting SET status_sk = 'Belum'::enum_ranting_status_sk
WHERE kode_wilayah NOT IN (SELECT code FROM tmp_pr);

UPDATE ranting r
SET status_sk = CASE
      WHEN t.status = 'ACTIVE' THEN 'Aktif'::enum_ranting_status_sk
      WHEN t.status IN ('PENDING', 'EXPIRED') THEN 'Proses'::enum_ranting_status_sk
      ELSE 'Belum'::enum_ranting_status_sk
    END,
    nomor_sk = NULLIF(t.sk_number, ''),
    sk_end_date = NULLIF(t.sk_end_date, '')::timestamptz,
    phone = COALESCE(NULLIF(t.leader_phone, ''), r.phone),
    ketua = COALESCE(NULLIF(t.ketua, ''), r.ketua),
    sekretaris = COALESCE(NULLIF(t.sekretaris, ''), r.sekretaris),
    updated_at = NOW()
FROM tmp_pr t
WHERE r.kode_wilayah = t.code;

-- Import Kader Internal
CREATE TEMP TABLE tmp_kader (
  external_id text, full_name text, jabatan text, nik text, kta_number text,
  phone text, email text, gender text, district_code text, village_code text
);
\copy tmp_kader FROM '${TMP_DIR}/kader.csv' WITH CSV HEADER

INSERT INTO kader (
  external_id, full_name, jabatan, nik, kta_number, phone, email, gender,
  pac_id, ranting_id, status_verifikasi, sumber_data, created_at, updated_at
)
SELECT
  t.external_id,
  t.full_name,
  CASE WHEN t.jabatan IN ('LEADER','SECRETARY','KASAT_BANSER','KETUA_MDS','MEMBER')
       THEN t.jabatan::enum_kader_jabatan
       ELSE 'MEMBER'::enum_kader_jabatan END,
  NULLIF(t.nik, ''),
  NULLIF(t.kta_number, ''),
  NULLIF(t.phone, ''),
  NULLIF(t.email, ''),
  NULLIF(t.gender, ''),
  p.id,
  r.id,
  'terverifikasi'::enum_kader_status_verifikasi,
  'konfercab_2026',
  NOW(), NOW()
FROM tmp_kader t
LEFT JOIN pac p ON p.kode_wilayah = t.district_code
LEFT JOIN ranting r ON r.kode_wilayah = t.village_code
ON CONFLICT (external_id) DO UPDATE SET
  full_name = EXCLUDED.full_name,
  jabatan = EXCLUDED.jabatan,
  nik = EXCLUDED.nik,
  kta_number = EXCLUDED.kta_number,
  phone = EXCLUDED.phone,
  email = EXCLUDED.email,
  pac_id = EXCLUDED.pac_id,
  ranting_id = EXCLUDED.ranting_id,
  updated_at = NOW();

-- Import Metadata Arsip Dokumen Internal
CREATE TEMP TABLE tmp_arch (
  external_id text, category text, file_name text, file_path text,
  mime_type text, file_size bigint, district_code text, village_code text, kader_ext_id text
);
\copy tmp_arch FROM '${TMP_DIR}/archives.csv' WITH CSV HEADER

INSERT INTO org_archives (
  external_id, title, category, file_name, source_path, mime_type, file_size,
  pac_id, ranting_id, kader_id, created_at, updated_at
)
SELECT
  t.external_id,
  COALESCE(NULLIF(t.file_name, ''), t.category || ' - ' || COALESCE(t.district_code, 'PC')),
  CASE WHEN t.category IN ('SK_MANAGEMENT','MANDATE_LETTER','KTA_COPY','PASS_PHOTO','OTHER')
       THEN t.category::enum_org_archives_category
       ELSE 'OTHER'::enum_org_archives_category END,
  NULLIF(t.file_name, ''),
  NULLIF(t.file_path, ''),
  NULLIF(t.mime_type, ''),
  t.file_size,
  p.id,
  r.id,
  k.id,
  NOW(), NOW()
FROM tmp_arch t
LEFT JOIN pac p ON p.kode_wilayah = t.district_code
LEFT JOIN ranting r ON r.kode_wilayah = t.village_code
LEFT JOIN kader k ON k.external_id = t.kader_ext_id
ON CONFLICT (external_id) DO UPDATE SET
  file_name = EXCLUDED.file_name,
  source_path = EXCLUDED.source_path,
  pac_id = EXCLUDED.pac_id,
  ranting_id = EXCLUDED.ranting_id,
  kader_id = EXCLUDED.kader_id,
  updated_at = NOW();

-- Tambah arsip agenda Konfercab X jika belum ada
INSERT INTO events (
  title, jenis, tanggal_mulai, lokasi, penyelenggara, deskripsi, created_at, updated_at
)
SELECT
  'Konferensi Cabang X GP Ansor Kabupaten Jombang',
  'Umum'::enum_events_jenis,
  '2026-12-20T08:00:00+07:00'::timestamptz,
  'Gedung B, SMK Plus Umar Zahid Bandarkedungmulyo, Jombang',
  'PC GP Ansor Kabupaten Jombang',
  'KADER MANDIRI, ANSOR DIGDAYA: Semangat Persatuan, Penguatan Ideologi, dan Konsolidasi Kader dalam melanjutkan Khidmat untuk Agama, Bangsa, dan Masyarakat.',
  NOW(), NOW()
WHERE NOT EXISTS (
  SELECT 1 FROM events WHERE title = 'Konferensi Cabang X GP Ansor Kabupaten Jombang'
);
SQL

echo "▶ [3/4] Ringkasan hasil sinkronisasi di ${DST_DB}:"
sudo -u postgres psql -d "$DST_DB" -t -A -c "
  SELECT 'PAC Aktif: ' || count(*) FROM pac WHERE status_sk = 'Aktif';
  SELECT 'PAC Berketua: ' || count(*) FROM pac WHERE ketua IS NOT NULL AND ketua <> '';
  SELECT 'Ranting Aktif: ' || count(*) FROM ranting WHERE status_sk = 'Aktif';
  SELECT 'Ranting Proses: ' || count(*) FROM ranting WHERE status_sk = 'Proses';
  SELECT 'Ranting Belum: ' || count(*) FROM ranting WHERE status_sk = 'Belum';
  SELECT 'Kader Internal: ' || count(*) FROM kader;
  SELECT 'Arsip Dokumen Internal: ' || count(*) FROM org_archives;
"

echo "✅ [4/4] Sinkronisasi selesai!"
