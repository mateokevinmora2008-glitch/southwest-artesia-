import { useState } from 'react'

const PHONE = '(575) 555-0192'
const PHONE_HREF = 'tel:+15755550192'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const links = [
    { label: 'Services', href: '#services' },
    { label: 'About', href: '#about' },
    { label: 'Contact', href: '#contact' },
  ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-navy-950/95 backdrop-blur-sm border-b border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2 group">
            <div className="w-9 h-9 bg-gold-500 rounded flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-navy-950" viewBox="0 0 24 24" fill="currentColor">
                <path d="M1 17h2v2H1v-2zm20 0h2v2h-2v-2zM3 13l1.5-4.5A2 2 0 0 1 6.4 7H17.6a2 2 0 0 1 1.9 1.5L21 13v4H3v-4zm2.5-1h13l-1.1-3.3a.5.5 0 0 0-.5-.3H7.1a.5.5 0 0 0-.5.3L5.5 12zM6.5 16a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3zm11 0a1.5 1.5 0 1 1 0-3 1.5 1.5 0 0 1 0 3z"/>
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
                className="text-gray-300 hover:text-gold-400 text-sm font-medium transition-colors">
                {l.label}
              </a>
            ))}
          </div>

          {/* Call button */}
          <div className="hidden md:block">
            <a href={PHONE_HREF}
              className="bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold px-4 py-2 rounded text-sm transition-colors">
              {PHONE}
            </a>
          </div>

          {/* Hamburger */}
          <button
            className="md:hidden text-gray-300 p-2"
            onClick={() => setOpen(o => !o)}
            aria-label="Toggle menu"
          >
            {open ? (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
              className="block py-3 text-gray-300 hover:text-gold-400 font-medium border-b border-white/5 transition-colors">
              {l.label}
            </a>
          ))}
          <a href={PHONE_HREF}
            className="mt-4 block text-center bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold py-3 rounded transition-colors">
            Call {PHONE}
          </a>
        </div>
      )}
    </nav>
  )
}
