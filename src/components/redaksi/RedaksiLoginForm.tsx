'use client'

import React, { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowLeft, ShieldCheck, Loader2 } from 'lucide-react'

export function RedaksiLoginForm() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(null)
    setLoading(true)

    try {
      const res = await fetch('/api/users/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password }),
      })
      const data = (await res.json()) as {
        message?: string
        errors?: Array<{ message?: string }>
      }

      if (!res.ok) {
        setError(data.errors?.[0]?.message || data.message || 'Email atau password salah.')
        setLoading(false)
        return
      }

      router.push('/redaksi')
      router.refresh()
    } catch {
      setError('Gagal terhubung ke server. Silakan coba lagi.')
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-[#052617] via-[#083b24] to-[#0b4a2e] relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: 'radial-gradient(rgba(255,255,255,0.45) 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      <div className="relative w-full max-w-md bg-white rounded-2xl border-t-4 border-ansor-gold shadow-2xl p-8 space-y-6">
        <div className="text-center space-y-2">
          <div className="w-16 h-16 mx-auto rounded-2xl bg-emerald-50 border border-emerald-100 ring-4 ring-amber-400/20 p-2 flex items-center justify-center">
            <img
              src="/logo-ansor.png"
              alt="Logo PC GP Ansor Jombang"
              width={48}
              height={48}
              className="w-full h-full object-contain"
            />
          </div>
          <div className="text-[11px] font-bold uppercase tracking-widest text-amber-700">
            Meja Redaksi &amp; Kontributor
          </div>
          <h1 className="text-2xl font-extrabold text-ansor-forest tracking-tight">
            RUANG <span className="text-ansor-emerald">REDAKSI</span>
          </h1>
          <p className="text-xs text-slate-600">
            Masuk dengan akun Redaktur PC, Kontributor PAC/PR, atau Admin untuk mengelola berita
            &amp; khutbah di ansorjombang.org.
          </p>
        </div>

        {error && (
          <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="redaksi-email" className="block text-xs font-bold text-slate-700">
              Email Akun
            </label>
            <input
              id="redaksi-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="nama@ansorjombang.org"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-ansor-primary/30 focus:border-ansor-primary"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="redaksi-password" className="block text-xs font-bold text-slate-700">
              Kata Sandi
            </label>
            <input
              id="redaksi-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 bg-slate-50 text-sm focus:outline-none focus:ring-2 focus:ring-ansor-primary/30 focus:border-ansor-primary"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 rounded-xl bg-ansor-primary text-white font-bold text-sm hover:bg-ansor-forest transition-colors inline-flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>{loading ? 'Memeriksa...' : 'Masuk ke Ruang Redaksi'}</span>
          </button>
        </form>

        <div className="pt-4 border-t border-slate-100 flex flex-col items-center gap-2 text-center">
          <a
            href="/"
            className="inline-flex items-center gap-1.5 text-xs font-bold text-ansor-primary hover:text-ansor-forest"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali ke Portal ansorjombang.org</span>
          </a>
          <span className="inline-flex items-center gap-1 text-[11px] text-slate-400">
            <ShieldCheck className="w-3 h-3" />
            Terintegrasi SSO 1 akun dengan SIM Organisasi (/admin)
          </span>
        </div>
      </div>
    </div>
  )
}
