-- ==============================================================================
-- Setup Database PostgreSQL — Portal Website PC GP Ansor Kabupaten Jombang
-- Jalankan di server Ubuntu:
--   sudo -u postgres psql -f deploy/setup-database.sql
-- (Ganti 'GANTI_PASSWORD_KUAT_DI_SINI' sebelum menjalankan!)
-- ==============================================================================

DO $$
BEGIN
  IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname = 'ansor_portal_user') THEN
    CREATE ROLE ansor_portal_user WITH LOGIN PASSWORD 'GANTI_PASSWORD_KUAT_DI_SINI';
  END IF;
END
$$;

CREATE DATABASE ansor_portal
  WITH OWNER = ansor_portal_user
       ENCODING = 'UTF8'
       TEMPLATE = template0;

GRANT ALL PRIVILEGES ON DATABASE ansor_portal TO ansor_portal_user;

\c ansor_portal
GRANT ALL ON SCHEMA public TO ansor_portal_user;
