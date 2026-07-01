const PHONE = '(575) 555-0192'
const PHONE_HREF = 'tel:+15755550192'

const hours = [
  { days: 'Monday – Friday', time: '7:00 AM – 7:00 PM' },
  { days: 'Saturday', time: '7:00 AM – 7:00 PM' },
  { days: 'Sunday', time: 'Towing Only (24/7)' },
  { days: 'Towing (All Days)', time: '24 Hours / 7 Days', highlight: true },
]

export default function Contact() {
  return (
    <section id="contact" className="bg-white py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-gold-500/10 rounded-full px-4 py-1.5 mb-4">
            <span className="text-gold-600 text-sm font-bold uppercase tracking-wider">Get In Touch</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy-900 mb-4">
            Contact Us
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            Need a tow or auto body work? Give us a call — we&rsquo;re ready to help.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Contact info */}
          <div className="space-y-6">
            {/* Phone */}
            <a href={PHONE_HREF}
              className="flex items-center gap-5 bg-navy-950 hover:bg-navy-900 border border-gold-500/20 hover:border-gold-500/50 rounded-2xl p-6 transition-all group">
              <div className="w-14 h-14 bg-gold-500 rounded-xl flex items-center justify-center flex-shrink-0">
                <svg className="w-7 h-7 text-navy-950" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1-9.4 0-17-7.6-17-17 0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"/>
                </svg>
              </div>
              <div>
                <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-1">Call Us</p>
                <p className="text-white font-black text-2xl group-hover:text-gold-400 transition-colors">{PHONE}</p>
                <p className="text-gray-500 text-sm mt-0.5">Available 24/7 for towing</p>
              </div>
            </a>

            {/* Address */}
            <div className="flex items-center gap-5 bg-gray-50 border border-gray-100 rounded-2xl p-6">
              <div className="w-14 h-14 bg-gold-500/15 rounded-xl flex items-center justify-center flex-shrink-0">
                <svg className="w-7 h-7 text-gold-600" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z"/>
                </svg>
              </div>
              <div>
                <p className="text-gray-400 text-xs font-semibold uppercase tracking-wider mb-1">Location</p>
                <p className="text-navy-900 font-bold text-lg">Artesia, New Mexico</p>
                <p className="text-gray-500 text-sm">Eddy County, NM 88210</p>
              </div>
            </div>

            {/* Emergency CTA */}
            <div className="bg-gold-500 rounded-2xl p-6 text-center">
              <p className="text-navy-950 font-black text-xl mb-1">Need Emergency Towing?</p>
              <p className="text-navy-800 text-sm mb-4">We&rsquo;re available around the clock.</p>
              <a href={PHONE_HREF}
                className="inline-block bg-navy-950 hover:bg-navy-900 text-white font-bold py-3 px-8 rounded-xl transition-colors">
                Call {PHONE}
              </a>
            </div>
          </div>

          {/* Hours */}
          <div className="bg-gray-50 border border-gray-100 rounded-2xl p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-gold-500/15 rounded-lg flex items-center justify-center">
                <svg className="w-5 h-5 text-gold-600" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"/>
                </svg>
              </div>
              <h3 className="text-navy-900 font-black text-xl">Business Hours</h3>
            </div>

            <div className="space-y-3">
              {hours.map(h => (
                <div key={h.days}
                  className={`flex justify-between items-center py-3 px-4 rounded-xl ${
                    h.highlight
                      ? 'bg-gold-500/10 border border-gold-500/30'
                      : 'border-b border-gray-100 last:border-0'
                  }`}>
                  <span className={`font-semibold text-sm ${h.highlight ? 'text-gold-600' : 'text-navy-900'}`}>
                    {h.days}
                  </span>
                  <span className={`font-bold text-sm ${h.highlight ? 'text-gold-600' : 'text-gray-600'}`}>
                    {h.time}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-8 p-4 bg-navy-950 rounded-xl">
              <p className="text-gold-400 font-semibold text-sm text-center">
                🔔 Emergency towing is available <strong className="text-gold-300">24 hours a day, 7 days a week</strong> — including holidays.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
