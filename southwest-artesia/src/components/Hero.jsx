const PHONE = '(575) 555-0192'
const PHONE_HREF = 'tel:+15755550192'

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen bg-navy-950 flex items-center overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0"
          style={{
            backgroundImage: `repeating-linear-gradient(45deg, #f59e0b 0, #f59e0b 1px, transparent 0, transparent 50%)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-navy-950 via-navy-900/90 to-navy-800/60" />

      {/* Yellow accent bar */}
      <div className="absolute left-0 top-0 bottom-0 w-1.5 bg-gold-500" />

      <div className="relative max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 py-32 w-full">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/30 rounded-full px-4 py-1.5 mb-6">
            <span className="w-2 h-2 bg-gold-500 rounded-full animate-pulse" />
            <span className="text-gold-400 text-sm font-semibold tracking-wide uppercase">
              24/7 Towing Available
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white leading-tight mb-4">
            Southwest<br />
            <span className="text-gold-500">Body &amp; Towing</span>
          </h1>

          {/* Tagline */}
          <p className="text-xl sm:text-2xl text-gray-300 font-medium mb-3">
            Artesia&rsquo;s Most Trusted Towing &amp; Auto Body Shop
          </p>
          <p className="text-gray-400 text-base sm:text-lg mb-10 max-w-lg">
            Fast, professional service when you need it most. Serving Artesia and all of Eddy County, New Mexico.
          </p>

          {/* CTA buttons */}
          <div className="flex flex-col sm:flex-row gap-4">
            <a href={PHONE_HREF}
              className="inline-flex items-center justify-center gap-3 bg-gold-500 hover:bg-gold-400 text-navy-950 font-black text-lg px-8 py-4 rounded-lg transition-all shadow-lg shadow-gold-500/25 hover:shadow-gold-400/40 hover:-translate-y-0.5">
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
              </svg>
              Call Now — {PHONE}
            </a>
            <a href="#services"
              className="inline-flex items-center justify-center gap-2 border-2 border-white/20 hover:border-gold-500/60 text-white hover:text-gold-400 font-semibold text-lg px-8 py-4 rounded-lg transition-all">
              View Services
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </a>
          </div>

          {/* Quick trust signals */}
          <div className="flex flex-wrap gap-6 mt-12 text-sm text-gray-400">
            {[
              { icon: '⚡', text: 'Fast Response Times' },
              { icon: '🏠', text: 'Locally Owned' },
              { icon: '🗺️', text: 'Eddy County, NM' },
            ].map(item => (
              <div key={item.text} className="flex items-center gap-2">
                <span>{item.icon}</span>
                <span>{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
