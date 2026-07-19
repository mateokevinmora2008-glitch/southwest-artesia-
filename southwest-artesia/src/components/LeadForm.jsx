import { useState } from 'react'
import { supabase, isSupabaseConfigured } from '../lib/supabase'
import { ADDRESS, SECOND_LOCATION } from '../config/business'

const LOCATIONS = [ADDRESS.city, SECOND_LOCATION.city]

const inputClass =
  'w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-navy-900 text-sm focus:outline-none focus:ring-2 focus:ring-gold-500 focus:border-transparent'

const initialForm = {
  name: '',
  phone: '',
  email: '',
  message: '',
  location: ADDRESS.city,
}

export default function LeadForm() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const [errorMessage, setErrorMessage] = useState('')

  function handleChange(e) {
    const { name, value } = e.target
    setForm(f => ({ ...f, [name]: value }))
  }

  async function handleSubmit(e) {
    e.preventDefault()

    if (!form.name.trim() || (!form.phone.trim() && !form.email.trim())) {
      setStatus('error')
      setErrorMessage('Please enter your name and a phone number or email so we can reach you.')
      return
    }

    if (!isSupabaseConfigured) {
      setStatus('error')
      setErrorMessage('Sorry, this form is temporarily unavailable. Please call us instead.')
      return
    }

    setStatus('submitting')
    setErrorMessage('')

    const { error } = await supabase.from('leads').insert({
      name: form.name.trim(),
      phone: form.phone.trim() || null,
      email: form.email.trim() || null,
      message: form.message.trim() || null,
      location: form.location,
    })

    if (error) {
      setStatus('error')
      setErrorMessage('Something went wrong sending your message. Please call us instead.')
      return
    }

    setStatus('success')
    setForm(initialForm)
  }

  if (status === 'success') {
    return (
      <div className="bg-gray-50 border border-gray-100 rounded-2xl p-8 text-center">
        <div className="w-14 h-14 bg-gold-500/15 rounded-xl flex items-center justify-center mx-auto mb-4">
          <svg className="w-7 h-7 text-gold-600" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4L9 16.2z" />
          </svg>
        </div>
        <h3 className="text-navy-900 font-black text-xl mb-2">Message Sent</h3>
        <p className="text-gray-500 text-sm mb-6">
          Thanks for reaching out — we&rsquo;ll get back to you shortly. For anything urgent, please call us directly.
        </p>
        <button
          type="button"
          onClick={() => setStatus('idle')}
          className="text-navy-900 font-semibold text-sm underline underline-offset-2 hover:text-gold-600 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-navy-900 rounded"
        >
          Send another message
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit} className="bg-gray-50 border border-gray-100 rounded-2xl p-8 space-y-4">
      <h3 className="text-navy-900 font-black text-xl mb-2">Send Us a Message</h3>

      <div>
        <label htmlFor="lead-name" className="block text-navy-900 text-sm font-semibold mb-1.5">
          Name <span className="text-gold-600">*</span>
        </label>
        <input
          id="lead-name"
          name="name"
          type="text"
          required
          value={form.name}
          onChange={handleChange}
          className={inputClass}
          placeholder="Your full name"
        />
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div>
          <label htmlFor="lead-phone" className="block text-navy-900 text-sm font-semibold mb-1.5">
            Phone
          </label>
          <input
            id="lead-phone"
            name="phone"
            type="tel"
            value={form.phone}
            onChange={handleChange}
            className={inputClass}
            placeholder="(575) 555-0100"
          />
        </div>
        <div>
          <label htmlFor="lead-email" className="block text-navy-900 text-sm font-semibold mb-1.5">
            Email
          </label>
          <input
            id="lead-email"
            name="email"
            type="email"
            value={form.email}
            onChange={handleChange}
            className={inputClass}
            placeholder="you@example.com"
          />
        </div>
      </div>

      <div>
        <label htmlFor="lead-location" className="block text-navy-900 text-sm font-semibold mb-1.5">
          Location
        </label>
        <select
          id="lead-location"
          name="location"
          value={form.location}
          onChange={handleChange}
          className={inputClass}
        >
          {LOCATIONS.map(city => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="lead-message" className="block text-navy-900 text-sm font-semibold mb-1.5">
          What do you need help with?
        </label>
        <textarea
          id="lead-message"
          name="message"
          rows={4}
          value={form.message}
          onChange={handleChange}
          className={`${inputClass} resize-none`}
          placeholder="Tell us about the tow or repair you need..."
        />
      </div>

      {status === 'error' && (
        <p className="text-sm font-semibold text-red-600" role="alert">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'submitting'}
        className="w-full bg-gold-500 hover:bg-gold-400 disabled:opacity-60 disabled:cursor-not-allowed text-navy-950 font-bold py-3 rounded-xl transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2"
      >
        {status === 'submitting' ? 'Sending...' : 'Send Message'}
      </button>
    </form>
  )
}
