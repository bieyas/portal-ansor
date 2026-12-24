import { NextResponse } from 'next/server'
import { readJobLogs, readJobState, requireSuperAdmin, runGit } from '@/lib/system-update'

export const dynamic = 'force-dynamic'

export async function GET(req: Request) {
  const auth = await requireSuperAdmin(req.headers)
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.message }, { status: auth.status })
  }

  const job = readJobState()
  const logs = readJobLogs()
  const currentCommit = await runGit(['rev-parse', '--short', 'HEAD']).catch(() => '')

  return NextResponse.json({
    job,
    logs,
    currentCommit,
  })
}
