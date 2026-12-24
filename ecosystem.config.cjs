// ==============================================================================
// PORTAL WEBSITE PC GP ANSOR KABUPATEN JOMBANG
// PM2 Process Manager Configuration (Ubuntu Server Production)
// ==============================================================================

module.exports = {
  apps: [
    {
      name: 'ansor-portal',
      cwd: '.',
      script: 'node_modules/next/dist/bin/next',
      args: 'start -p 3694',
      instances: 1,
      exec_mode: 'fork',
      autorestart: true,
      watch: false,
      max_memory_restart: '700M',
      env_production: {
        NODE_ENV: 'production',
        PORT: 3694,
      },
      error_file: './logs/portal-err.log',
      out_file: './logs/portal-out.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      combine_logs: true,
      time: true,
    },
  ],
}
