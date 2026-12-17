'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'
import WelcomeCommander from '@/components/WelcomeCommander'

export default function SignIn() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [messageTone, setMessageTone] = useState<'error' | 'ok'>('error')
  const [loading, setLoading] = useState(false)
  const [showSplash, setShowSplash] = useState(false)
  const [forgotMode, setForgotMode] = useState(false)
  const router = useRouter()

  const handleSignIn = async () => {
    setLoading(true)
    setMessage('')
    const { error } = await supabase!.auth.signInWithPassword({ email, password })
    if (error) {
      setMessageTone('error')
      setMessage(error.message)
      setLoading(false)
    } else {
      // Show splash — onComplete fires router.push
      setShowSplash(true)
    }
  }

  const handleForgotPassword = async () => {
    const trimmed = email.trim()
    if (!trimmed) {
      setMessageTone('error')
      setMessage('Enter the email on your account.')
      return
    }
    setLoading(true)
    setMessage('')
    const redirectTo = `${window.location.origin}/reset-password`
    const { error } = await supabase!.auth.resetPasswordForEmail(trimmed, { redirectTo })
    if (error) {
      setMessageTone('error')
      setMessage(error.message)
    } else {
      setMessageTone('ok')
      setMessage('Check your email for a link to set a new password.')
    }
    setLoading(false)
  }

  if (showSplash) {
    return (
      <WelcomeCommander onComplete={() => router.push('/dashboard')} />
    )
  }

  return (
    <main className="min-h-screen bg-[#07080a] flex items-center justify-center">
      <div className="bg-[#0e1014] border border-[#2a3040] rounded-xl p-8 w-full max-w-md">
        <h1 className="text-[#e8a020] font-bold text-2xl tracking-widest uppercase text-center mb-8">
          {forgotMode ? 'Reset Password' : 'Sign In'}
        </h1>
        <input
          type="email"
          placeholder="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="w-full bg-[#07080a] border border-[#2a3040] rounded-lg px-4 py-3 text-white placeholder-[#606878] mb-4 outline-none focus:border-[#e8a020]"
        />
        {!forgotMode && (
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full bg-[#07080a] border border-[#2a3040] rounded-lg px-4 py-3 text-white placeholder-[#606878] mb-2 outline-none focus:border-[#e8a020]"
          />
        )}
        {forgotMode && (
          <p className="text-sm text-[#606878] mb-6 leading-relaxed">
            Enter your account email. Buddy will send a link to set a new password.
          </p>
        )}
        {!forgotMode && (
          <div className="mb-6 text-right">
            <button
              type="button"
              onClick={() => { setForgotMode(true); setMessage('') }}
              className="text-sm text-[#e8a020] hover:underline"
            >
              Forgot password?
            </button>
          </div>
        )}
        <button
          onClick={forgotMode ? handleForgotPassword : handleSignIn}
          disabled={loading}
          className="w-full bg-gradient-to-r from-[#c0281a] to-[#e8a020] text-white font-bold py-3 rounded-lg uppercase tracking-widest hover:opacity-90 transition-opacity"
        >
          {loading
            ? (forgotMode ? 'Sending...' : 'Signing In...')
            : (forgotMode ? 'Send reset link' : 'Sign In')}
        </button>
        {message && (
          <p className={`text-center mt-4 text-sm ${messageTone === 'ok' ? 'text-[#e8a020]' : 'text-red-400'}`}>{message}</p>
        )}
        {forgotMode ? (
          <p className="text-center mt-6 text-sm text-[#606878]">
            <button
              type="button"
              onClick={() => { setForgotMode(false); setMessage('') }}
              className="text-[#e8a020] hover:underline"
            >
              Back to sign in
            </button>
          </p>
        ) : (
          <p className="text-center mt-6 text-sm text-[#606878]">
            Don&apos;t have an account?{' '}
            <a href="/signup" className="text-[#e8a020] hover:underline">
              Sign up
            </a>
          </p>
        )}
      </div>
    </main>
  )
}
