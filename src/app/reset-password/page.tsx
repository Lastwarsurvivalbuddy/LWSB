'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function ResetPassword() {
  const router = useRouter()
  const [password, setPassword] = useState('')
  const [confirm, setConfirm] = useState('')
  const [ready, setReady] = useState(false)
  const [checking, setChecking] = useState(true)
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [messageTone, setMessageTone] = useState<'error' | 'ok'>('error')

  useEffect(() => {
    let active = true

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event) => {
      if (!active) return
      if (event === 'PASSWORD_RECOVERY' || event === 'SIGNED_IN') {
        setReady(true)
        setChecking(false)
      }
    })

    async function establishRecoverySession() {
      const hash = new URLSearchParams(window.location.hash.replace(/^#/, ''))
      const hashError = hash.get('error_description')
      if (hashError) {
        setMessageTone('error')
        setMessage(hashError.replace(/\+/g, ' '))
        setChecking(false)
        return
      }

      const params = new URLSearchParams(window.location.search)
      const code = params.get('code')
      const tokenHash = params.get('token_hash')
      const type = params.get('type')

      if (code) {
        const { error } = await supabase.auth.exchangeCodeForSession(code)
        if (!active) return
        if (error) {
          setMessageTone('error')
          setMessage(error.message)
          setChecking(false)
          return
        }
        setReady(true)
        setChecking(false)
        return
      }

      if (tokenHash && type === 'recovery') {
        const { error } = await supabase.auth.verifyOtp({
          token_hash: tokenHash,
          type: 'recovery',
        })
        if (!active) return
        if (error) {
          setMessageTone('error')
          setMessage(error.message)
          setChecking(false)
          return
        }
        setReady(true)
        setChecking(false)
        return
      }

      const { data } = await supabase.auth.getSession()
      if (!active) return
      if (data.session) setReady(true)
      setChecking(false)
    }

    establishRecoverySession()

    return () => {
      active = false
      subscription.unsubscribe()
    }
  }, [])

  const handleUpdate = async () => {
    if (password.length < 6) {
      setMessageTone('error')
      setMessage('Use at least 6 characters.')
      return
    }
    if (password !== confirm) {
      setMessageTone('error')
      setMessage('Those passwords do not match.')
      return
    }
    setLoading(true)
    setMessage('')
    const { error } = await supabase.auth.updateUser({ password })
    if (error) {
      setMessageTone('error')
      setMessage(error.message)
      setLoading(false)
      return
    }
    setMessageTone('ok')
    setMessage('Password updated. Taking you to your dashboard.')
    setLoading(false)
    router.push('/dashboard')
  }

  return (
    <main className="min-h-screen bg-[#07080a] flex items-center justify-center">
      <div className="bg-[#0e1014] border border-[#2a3040] rounded-xl p-8 w-full max-w-md">
        <h1 className="text-[#e8a020] font-bold text-2xl tracking-widest uppercase text-center mb-8">
          New Password
        </h1>
        {checking ? (
          <p className="text-center text-sm text-[#606878]">Checking your reset link...</p>
        ) : ready ? (
          <>
            <input
              type="password"
              placeholder="New password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-[#07080a] border border-[#2a3040] rounded-lg px-4 py-3 text-white placeholder-[#606878] mb-4 outline-none focus:border-[#e8a020]"
            />
            <input
              type="password"
              placeholder="Confirm new password"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className="w-full bg-[#07080a] border border-[#2a3040] rounded-lg px-4 py-3 text-white placeholder-[#606878] mb-6 outline-none focus:border-[#e8a020]"
            />
            <button
              onClick={handleUpdate}
              disabled={loading}
              className="w-full bg-gradient-to-r from-[#c0281a] to-[#e8a020] text-white font-bold py-3 rounded-lg uppercase tracking-widest hover:opacity-90 transition-opacity"
            >
              {loading ? 'Saving...' : 'Set new password'}
            </button>
          </>
        ) : (
          <p className="text-sm text-[#606878] leading-relaxed text-center">
            Open the reset link from your email, or request a new one from the sign-in page.
          </p>
        )}
        {message && (
          <p className={`text-center mt-4 text-sm ${messageTone === 'ok' ? 'text-[#e8a020]' : 'text-red-400'}`}>{message}</p>
        )}
        <p className="text-center mt-6 text-sm text-[#606878]">
          <a href="/signin" className="text-[#e8a020] hover:underline">
            Back to sign in
          </a>
        </p>
      </div>
    </main>
  )
}
