import { execFile } from 'child_process'
import { promisify } from 'util'
import fs from 'fs'
import path from 'path'
import { getPayload } from 'payload'
import config from '@payload-config'
import { canUseSystemUpdate, getRoleUser } from '@/access/roles'

const execFileAsync = promisify(execFile)

export const STATE_FILE = path.resolve(process.cwd(), 'logs', 'system-update-state.json')
export const LOG_FILE = path.resolve(process.cwd(), 'logs', 'system-update.log')

export interface UpdateJobState {
  status: 'idle' | 'running' | 'reloading' | 'completed' | 'failed'
  step: string
  startedAt?: string
  finishedAt?: string
  fromCommit?: string
  toCommit?: string
  error?: string
}

export async function requireSuperAdmin(headers: Headers) {
  const payload = await getPayload({ config })
  const { user } = await payload.auth({ headers })
  if (!user) {
    return { authorized: false as const, status: 401, message: 'Unauthorized' }
  }
  if (!canUseSystemUpdate(getRoleUser({ user }))) {
    return {
      authorized: false as const,
      status: 403,
      message: 'Hanya Superadmin atau pengguna berizin khusus yang diizinkan.',
    }
  }
  return { authorized: true as const, user }
}

export async function runGit(args: string[]): Promise<string> {
  const { stdout } = await execFileAsync('git', args, {
    cwd: process.cwd(),
    timeout: 20000,
  })
  return stdout.trim()
}

export function readJobState(): UpdateJobState {
  try {
    if (!fs.existsSync(STATE_FILE)) {
      return { status: 'idle', step: 'Siap' }
    }
    const raw = fs.readFileSync(STATE_FILE, 'utf-8')
    return JSON.parse(raw) as UpdateJobState
  } catch {
    return { status: 'idle', step: 'Siap' }
  }
}

export function writeJobState(state: UpdateJobState) {
  fs.mkdirSync(path.dirname(STATE_FILE), { recursive: true })
  fs.writeFileSync(STATE_FILE, JSON.stringify(state, null, 2), 'utf-8')
}

export function readJobLogs(): string {
  try {
    if (!fs.existsSync(LOG_FILE)) return ''
    const content = fs.readFileSync(LOG_FILE, 'utf-8')
    // Ambil maksimal 120 baris terakhir agar ringan di modal
    const lines = content.split(/\r?\n/)
    return lines.slice(-120).join('\n')
  } catch {
    return ''
  }
}
