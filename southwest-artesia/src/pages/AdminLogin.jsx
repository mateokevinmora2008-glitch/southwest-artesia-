import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase, isSupabaseConfigured } from '../lib/supabase'

export default function AdminLogin() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [status, setStatus] = useState('idle') // idle | submitting | error
  const [errorMessage, setErrorMessage] = useState('')

  useEffect(() => {
    if (!isSupabaseConfigured) return

    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate('/admin/leads', { replace: true })
    })
  }, [navigate])

  async function handleSubmit(e) {
    e.preventDefault()

    if (!isSupabaseConfigured) {
      setStatus('error')
      setErrorMessage('Staff login is not configured. Please contact the site administrator.')
      return
    }

    setStatus('submitting')
    setErrorMessage('')

    const { error } = await supabase.auth.signInWithPassword({ email, password })

    if (error) {
      setStatus('error')
      setErrorMessage('Invalid email or password.')
      return
    }

    navigate('/admin/leads', { replace: true })
  }

  return (
    <div className="min-h-screen bg-navy-950 flex items-center justify-center px-6 font-sans">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-gold-500 rounded-xl flex items-center justify-center mx-auto mb-4">
            <svg className="w-6 h-6 text-navy-950" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M18 18.5a1.5 1.5 0 0 1-1.5-1.5 1.5 1.5 0 0 1 1.5-1.5 1.5 1.5 0 0 1 1.5 1.5 1.5 1.5 0 0 1-1.5 1.5M19.5 9.5l1.96 2.5H17V9.5h2.5M6 18.5A1.5 1.5 0 0 1 4.5 17 1.5 1.5 0 0 1 6 15.5 1.5 1.5 0 0 1 7.5 17 1.5 1.5 0 0 1 6 18.5M20 8h-3V4H3c-1.11 0-2 .89-2 2v11h2a3 3 0 0 0 3 3 3 3 0 0 0 3-3h6a3 3 0 0 0 3 3 3 3 0 0 0 3-3h2v-5l-3-4z"/>
            </svg>
          </div>
          <h1 className="text-white font-black text-2xl">Staff Login</h1>
          <p className="text-gray-400 text-sm mt-1">Southwest Body &amp; Towing</p>
        </div>

        <form onSubmit={handleSubmit} className="bg-navy-900 border border-white/10 rounded-2xl p-6 space-y-4">
          <div>
            <label htmlFor="admin-email" className="block text-gray-300 text-sm font-semibold mb-1.5">
              Email
            </label>
            <input
              id="admin-email"
              type="email"
              required
              autoComplete="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-navy-950 px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-gold-500"
              placeholder="you@southwest1523.com"
            />
          </div>

          <div>
            <label htmlFor="admin-password" className="block text-gray-300 text-sm font-semibold mb-1.5">
              Password
            </label>
            <input
              id="admin-password"
              type="password"
              required
              autoComplete="current-password"
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full rounded-xl border border-white/10 bg-navy-950 px-4 py-3 text-white text-sm focus:outline-none focus:ring-2 focus:ring-gold-500"
              placeholder="••••••••"
            />
          </div>

          {status === 'error' && (
            <p className="text-sm font-semibold text-red-400" role="alert">
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={status === 'submitting'}
            className="w-full bg-gold-500 hover:bg-gold-400 disabled:opacity-60 disabled:cursor-not-allowed text-navy-950 font-bold py-3 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-900"
          >
            {status === 'submitting' ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  )
}
