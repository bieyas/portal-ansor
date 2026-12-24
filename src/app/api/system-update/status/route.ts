import { NextResponse } from 'next/server'
import { readJobState, requireSuperAdmin, runGit } from '@/lib/system-update'

export const dynamic = 'force-dynamic'

export async function GET(req: Request) {
  const auth = await requireSuperAdmin(req.headers)
  if (!auth.authorized) {
    return NextResponse.json({ error: auth.message }, { status: auth.status })
  }

  try {
    const url = new URL(req.url)
    const shouldFetch = url.searchParams.get('fetch') !== '0'

    if (shouldFetch) {
      try {
        await runGit(['fetch', 'origin', 'main', '--quiet'])
      } catch {
        // Tetap lanjut baca status lokal jika jaringan sedang lambat
      }
    }

    const [currentCommit, currentDate, currentSubject, remoteCommit, behindRaw] =
      await Promise.all([
        runGit(['rev-parse', '--short', 'HEAD']),
        runGit(['log', '-1', '--format=%ci', 'HEAD']),
        runGit(['log', '-1', '--format=%s', 'HEAD']),
        runGit(['rev-parse', '--short', 'origin/main']).catch(() => ''),
        runGit(['rev-list', '--count', 'HEAD..origin/main']).catch(() => '0'),
      ])

    const behindCount = Number.parseInt(behindRaw, 10) || 0
    let pendingCommits: Array<{ hash: string; subject: string; date: string }> = []

    if (behindCount > 0) {
      const logRaw = await runGit([
        'log',
        'HEAD..origin/main',
        '--pretty=format:%h|||%s|||%ci',
        '-n',
        '10',
      ]).catch(() => '')

      pendingCommits = logRaw
        .split(/\r?\n/)
        .filter(Boolean)
        .map((line) => {
          const [hash, subject, date] = line.split('|||')
          return { hash: hash || '', subject: subject || '', date: date || '' }
        })
    }

    const job = readJobState()

    return NextResponse.json({
      hasUpdate: behindCount > 0,
      behindCount,
      currentCommit,
      currentDate,
      currentSubject,
      remoteCommit: remoteCommit || currentCommit,
      pendingCommits,
      job,
    })
  } catch (err) {
    return NextResponse.json(
      {
        error: err instanceof Error ? err.message : 'Gagal memeriksa status pembaruan Git.',
      },
      { status: 500 },
    )
  }
}
