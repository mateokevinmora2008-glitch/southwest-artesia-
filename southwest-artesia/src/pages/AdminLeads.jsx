import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase, isSupabaseConfigured } from '../lib/supabase'

function loadLeads() {
  return supabase.from('leads').select('*').order('created_at', { ascending: false })
}

export default function AdminLeads() {
  const navigate = useNavigate()
  const [leads, setLeads] = useState([])
  const [status, setStatus] = useState(isSupabaseConfigured ? 'loading' : 'error') // loading | ready | error

  useEffect(() => {
    if (!isSupabaseConfigured) return

    let ignore = false

    loadLeads().then(({ data, error }) => {
      if (ignore) return
      if (error) {
        setStatus('error')
        return
      }
      setLeads(data)
      setStatus('ready')
    })

    return () => {
      ignore = true
    }
  }, [])

  function handleRefresh() {
    if (!isSupabaseConfigured) return

    setStatus('loading')
    loadLeads().then(({ data, error }) => {
      if (error) {
        setStatus('error')
        return
      }
      setLeads(data)
      setStatus('ready')
    })
  }

  async function handleLogout() {
    if (isSupabaseConfigured) {
      await supabase.auth.signOut()
    }
    navigate('/admin', { replace: true })
  }

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <header className="bg-navy-950 border-b border-white/10">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 h-16 flex items-center justify-between">
          <div>
            <p className="text-white font-black text-lg leading-tight">Leads Dashboard</p>
            <p className="text-gray-400 text-xs">Southwest Body &amp; Towing</p>
          </div>
          <button
            onClick={handleLogout}
            className="text-gray-300 hover:text-gold-400 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded px-2 py-1"
          >
            Sign Out
          </button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto px-6 sm:px-8 py-10">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-navy-900 font-black text-2xl">Submitted Leads</h1>
          <button
            onClick={handleRefresh}
            disabled={!isSupabaseConfigured}
            className="text-navy-900 hover:text-gold-600 text-sm font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-900 rounded px-2 py-1 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Refresh
          </button>
        </div>

        {status === 'loading' && (
          <p className="text-gray-500 text-sm">Loading leads...</p>
        )}

        {status === 'error' && (
          <p className="text-red-600 text-sm font-semibold" role="alert">
            {isSupabaseConfigured
              ? 'Could not load leads. Please try again.'
              : 'Leads dashboard is not configured. Please contact the site administrator.'}
          </p>
        )}

        {status === 'ready' && leads.length === 0 && (
          <p className="text-gray-500 text-sm">No leads submitted yet.</p>
        )}

        {status === 'ready' && leads.length > 0 && (
          <div className="bg-white border border-gray-100 rounded-2xl overflow-hidden overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-gray-50 text-gray-500 uppercase text-xs tracking-wider">
                <tr>
                  <th className="px-5 py-3 font-semibold">Submitted</th>
                  <th className="px-5 py-3 font-semibold">Name</th>
                  <th className="px-5 py-3 font-semibold">Phone</th>
                  <th className="px-5 py-3 font-semibold">Email</th>
                  <th className="px-5 py-3 font-semibold">Location</th>
                  <th className="px-5 py-3 font-semibold">Message</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {leads.map(lead => (
                  <tr key={lead.id} className="align-top">
                    <td className="px-5 py-4 whitespace-nowrap text-gray-500">
                      {new Date(lead.created_at).toLocaleString()}
                    </td>
                    <td className="px-5 py-4 font-semibold text-navy-900">{lead.name}</td>
                    <td className="px-5 py-4 text-gray-600">{lead.phone || '—'}</td>
                    <td className="px-5 py-4 text-gray-600 break-all">{lead.email || '—'}</td>
                    <td className="px-5 py-4">
                      <span className="inline-block bg-gold-500/15 text-gold-700 text-xs font-semibold px-2.5 py-1 rounded-full">
                        {lead.location || '—'}
                      </span>
                    </td>
                    <td className="px-5 py-4 text-gray-600 max-w-xs">{lead.message || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  )
}
