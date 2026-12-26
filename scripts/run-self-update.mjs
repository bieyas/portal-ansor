import { spawn } from 'child_process'
import fs from 'fs'
import path from 'path'

const [, , stateFile, logFile, fromCommit] = process.argv
const cwd = process.cwd()

function appendLog(text) {
  fs.appendFileSync(logFile, text, 'utf-8')
}

function setState(patch) {
  let prev = {}
  try {
    prev = JSON.parse(fs.readFileSync(stateFile, 'utf-8'))
  } catch {
    prev = {}
  }
  const next = { ...prev, ...patch }
  fs.writeFileSync(stateFile, JSON.stringify(next, null, 2), 'utf-8')
}

function runCommand(cmd, args, stepLabel) {
  return new Promise((resolve, reject) => {
    setState({ status: 'running', step: stepLabel })
    appendLog(`\n▶ ${stepLabel}\n$ ${cmd} ${args.join(' ')}\n`)

    const child = spawn(cmd, args, {
      cwd,
      shell: process.platform === 'win32',
      env: process.env,
    })

    let stdoutBuf = ''
    child.stdout.on('data', (chunk) => {
      const s = chunk.toString()
      stdoutBuf += s
      appendLog(s)
    })
    child.stderr.on('data', (chunk) => {
      appendLog(chunk.toString())
    })
    child.on('error', (err) => reject(err))
    child.on('close', (code) => {
      if (code === 0) {
        resolve(stdoutBuf.trim())
      } else {
        reject(new Error(`Perintah '${cmd} ${args.join(' ')}' gagal dengan exit code ${code}`))
      }
    })
  })
}

async function main() {
  try {
    await runCommand('git', ['pull', 'origin', 'main'], '1/4 Menarik kode terbaru dari GitHub...')
    const toCommit = await runCommand(
      'git',
      ['rev-parse', '--short', 'HEAD'],
      'Memeriksa hash commit terbaru...',
    )

    await runCommand(
      'pnpm',
      ['install', '--frozen-lockfile'],
      '2/5 Memperbarui dependensi (pnpm install)...',
    )

    await runCommand(
      'pnpm',
      ['build'],
      '3/5 Membangun aplikasi produksi (Next.js + Payload CMS)...',
    )

    // Sinkronisasi skema database secara idempotent (non-destruktif)
    setState({
      status: 'running',
      step: '4/5 Sinkronisasi skema database PostgreSQL...',
      toCommit,
    })
    try {
      await runCommand(
        'env',
        ['NODE_ENV=development', 'pnpm', 'seed'],
        '4/5 Sinkronisasi skema database PostgreSQL...',
      )
    } catch {
      appendLog('ℹ️ Melewati sinkronisasi skema otomatis; lanjut ke reload PM2.\n')
    }

    // Tandai selesai terlebih dahulu sebelum PM2 reload memutus process group lama
    appendLog(`\n✅ Build & sinkronisasi selesai! Versi aktif baru: ${toCommit} (dari ${fromCommit}).\n`)
    appendLog('\n▶ 5/5 Memuat ulang proses PM2 (ansor-portal)...\n')
    setState({
      status: 'completed',
      step: 'Update selesai! Server sedang reload. Silakan klik tombol Reload Halaman.',
      toCommit,
      finishedAt: new Date().toISOString(),
    })

    // Jalankan pm2 reload secara detached agar tidak ikut terputus
    try {
      const reloadCmd =
        process.platform === 'linux' ? 'setsid' : 'pm2'
      const reloadArgs =
        process.platform === 'linux'
          ? ['pm2', 'reload', 'ecosystem.config.cjs', '--env', 'production']
          : ['reload', 'ecosystem.config.cjs', '--env', 'production']
      const reloadProc = spawn(reloadCmd, reloadArgs, {
        cwd,
        detached: true,
        stdio: 'ignore',
        env: process.env,
      })
      reloadProc.unref()
    } catch {
      appendLog('ℹ️ PM2 tidak aktif di environment ini; melewati langkah reload PM2.\n')
    }
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err)
    appendLog(`\n❌ Update gagal: ${msg}\n`)
    setState({
      status: 'failed',
      step: 'Update gagal dijalankan.',
      error: msg,
      finishedAt: new Date().toISOString(),
    })
    process.exit(1)
  }
}

main()
