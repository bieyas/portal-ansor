-- ============================================================================
-- Migrasi Aman RBAC 2-Dimensi — Portal PC GP Ansor Kabupaten Jombang
-- Jalankan di server produksi setelah schema Payload tersinkronisasi:
--   sudo -u postgres psql -d ansor_portal -f deploy/migrate-rbac.sql
-- ============================================================================

DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'users' AND column_name = 'scope_level'
  ) THEN
    -- Pastikan enum baru sudah menerima value redaktur / kontributor / admin
    UPDATE users SET role = 'redaktur', scope_level = 'pc' WHERE role::text = 'editor';
    UPDATE users SET role = 'kontributor', scope_level = 'pac' WHERE role::text = 'contributor_pac';
    UPDATE users SET scope_level = 'pc'
      WHERE role::text = 'super_admin' AND (scope_level IS NULL OR scope_level::text = '');
  END IF;
END
$$;
