#!/usr/bin/env bash
# ==============================================================================
# Script Update & Deploy Otomatis — Portal PC GP Ansor Jombang
# Penggunaan di server Ubuntu: bash deploy/deploy.sh
# ==============================================================================

set -euo pipefail

APP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$APP_DIR"

echo "▶ [1/5] Menarik kode terbaru dari GitHub (branch main)..."
git pull origin main

echo "▶ [2/5] Menginstall dependensi..."
pnpm install --frozen-lockfile

echo "▶ [3/5] Membangun aplikasi produksi Next.js + Payload CMS..."
pnpm build

echo "▶ [4/5] Memuat ulang proses PM2 (ansor-portal)..."
mkdir -p logs
if pm2 describe ansor-portal >/dev/null 2>&1; then
  pm2 reload ecosystem.config.cjs --env production
else
  pm2 start ecosystem.config.cjs --env production
fi
pm2 save

echo "▶ [5/5] Verifikasi health check lokal (port 3694)..."
sleep 2
HTTP_STATUS=$(curl -s -o /dev/null -w "%{http_code}" http://127.0.0.1:3694/ || true)
if [ "$HTTP_STATUS" = "200" ]; then
  echo "✅ Deploy berhasil! Portal aktif di http://127.0.0.1:3694 (HTTP $HTTP_STATUS)"
else
  echo "⚠️  Server merespons HTTP $HTTP_STATUS — cek log dengan: pm2 logs ansor-portal --lines 50"
  exit 1
fi
