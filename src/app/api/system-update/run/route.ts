import { NextResponse } from 'next/server'
import { spawn } from 'child_process'
import fs from 'fs'
import path from 'path'
import {
  LOG_FILE,
  readJobState,
  requireSuperAdmin,
  runGit,
  STATE_FILE,
  writeJobState,
} from '@/lib/system-update'

export const dynamic = 'force-dynamic'

export async function POST(req: Request) {
  const auth = await requireSuperAdmin(req.headers)
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.message }, { status: auth.status })
  }

  const currentJob = readJobState()
  const startedMs = currentJob.startedAt ? Date.parse(currentJob.startedAt) : 0
  const isStale = !startedMs || Date.now() - startedMs > 5 * 60 * 1000
  if ((currentJob.status === 'running' || currentJob.status === 'reloading') && !isStale) {
    return NextResponse.json(
      { error: 'Proses update sedang berjalan. Mohon tunggu hingga selesai.' },
      { status: 409 },
    )
  }

  const fromCommit = await runGit(['rev-parse', '--short', 'HEAD']).catch(() => 'unknown')

  fs.mkdirSync(path.dirname(LOG_FILE), { recursive: true })
  fs.writeFileSync(
    LOG_FILE,
    `[${new Date().toISOString()}] Memulai proses update sistem dari commit ${fromCommit}...\n`,
    'utf-8',
  )

  writeJobState({
    status: 'running',
    step: 'Menarik kode terbaru dari GitHub (git pull)...',
    startedAt: new Date().toISOString(),
    fromCommit,
  })

  // Script runner node mandiri agar tetap berjalan mulus saat PM2 reload
  const runnerScript = path.resolve(process.cwd(), 'scripts', 'run-self-update.mjs')
  const child = spawn(process.execPath, [runnerScript, STATE_FILE, LOG_FILE, fromCommit], {
    cwd: process.cwd(),
    detached: true,
    stdio: 'ignore',
    env: process.env,
  })
  child.unref()

  return NextResponse.json({
    ok: true,
    message: 'Proses update sistem dimulai.',
    fromCommit,
  })
}
