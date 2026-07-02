import { useState } from 'react'
import { PHONE, PHONE_HREF } from '../config/business'

const links = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-navy-950/95 backdrop-blur-sm border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2 group rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950">
            <div className="w-9 h-9 bg-gold-500 rounded flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-navy-950" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M18 18.5a1.5 1.5 0 0 1-1.5-1.5 1.5 1.5 0 0 1 1.5-1.5 1.5 1.5 0 0 1 1.5 1.5 1.5 1.5 0 0 1-1.5 1.5M19.5 9.5l1.96 2.5H17V9.5h2.5M6 18.5A1.5 1.5 0 0 1 4.5 17 1.5 1.5 0 0 1 6 15.5 1.5 1.5 0 0 1 7.5 17 1.5 1.5 0 0 1 6 18.5M20 8h-3V4H3c-1.11 0-2 .89-2 2v11h2a3 3 0 0 0 3 3 3 3 0 0 0 3-3h6a3 3 0 0 0 3 3 3 3 0 0 0 3-3h2v-5l-3-4z"/>
              </svg>
            </div>
            <div className="leading-tight">
              <div className="text-white font-bold text-sm sm:text-base">Southwest Body</div>
              <div className="text-gold-500 font-semibold text-xs sm:text-sm -mt-0.5">&amp; Towing</div>
            </div>
          </a>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {links.map(l => (
              <a key={l.href} href={l.href}
                className="text-gray-300 hover:text-gold-400 text-sm font-medium transition-colors rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500">
                {l.label}
              </a>
            ))}
          </div>

          {/* Call button */}
          <div className="hidden md:block">
            <a href={PHONE_HREF}
              className="bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold px-4 py-2 rounded text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2 focus-visible:ring-offset-navy-950">
              {PHONE}
            </a>
          </div>

          {/* Hamburger */}
          <button
            className="md:hidden text-gray-300 p-2 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500"
            onClick={() => setOpen(o => !o)}
            aria-label="Toggle navigation menu"
            aria-expanded={open}
          >
            {open ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden bg-navy-900 border-t border-white/10 px-4 pb-4 pt-2">
          {links.map(l => (
            <a key={l.href} href={l.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-gray-300 hover:text-gold-400 font-medium border-b border-white/5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-500 rounded">
              {l.label}
            </a>
          ))}
          <a href={PHONE_HREF}
            className="mt-4 block text-center bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold py-3 rounded transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400">
            Call {PHONE}
          </a>
        </div>
      )}
    </nav>
  )
}
