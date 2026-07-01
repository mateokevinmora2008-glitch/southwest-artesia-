const PHONE = '(575) 555-0192'
const PHONE_HREF = 'tel:+15755550192'

export default function Footer() {
  return (
    <footer className="bg-navy-950 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12 py-12">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-9 h-9 bg-gold-500 rounded flex items-center justify-center flex-shrink-0">
                <svg className="w-5 h-5 text-navy-950" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18 18.5a1.5 1.5 0 0 1-1.5-1.5 1.5 1.5 0 0 1 1.5-1.5 1.5 1.5 0 0 1 1.5 1.5 1.5 1.5 0 0 1-1.5 1.5M19.5 9.5l1.96 2.5H17V9.5h2.5M6 18.5A1.5 1.5 0 0 1 4.5 17 1.5 1.5 0 0 1 6 15.5 1.5 1.5 0 0 1 7.5 17 1.5 1.5 0 0 1 6 18.5M20 8h-3V4H3c-1.11 0-2 .89-2 2v11h2a3 3 0 0 0 3 3 3 3 0 0 0 3-3h6a3 3 0 0 0 3 3 3 3 0 0 0 3-3h2v-5l-3-4z"/>
                </svg>
              </div>
              <div>
                <div className="text-white font-bold text-sm">Southwest Body</div>
                <div className="text-gold-500 font-semibold text-xs">&amp; Towing</div>
              </div>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              Artesia&rsquo;s most trusted towing and auto body shop. Locally owned and proudly serving Eddy County, New Mexico.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Services</h4>
            <ul className="space-y-2">
              {[
                '24/7 Emergency Towing',
                'Collision Repair',
                'Auto Body Work',
                'Roadside Assistance',
                'Local & Long Distance Towing',
              ].map(s => (
                <li key={s} className="text-gray-500 text-sm hover:text-gray-300 transition-colors">
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-bold mb-4 text-sm uppercase tracking-wider">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a href={PHONE_HREF} className="text-gold-400 hover:text-gold-300 font-bold transition-colors">
                  {PHONE}
                </a>
              </li>
              <li className="text-gray-500 text-sm">
                Artesia, NM 88210<br />Eddy County, New Mexico
              </li>
              <li className="text-gray-500 text-sm">
                Mon–Sat: 7:00 AM – 7:00 PM<br />
                <span className="text-gold-500/80">Towing: 24/7</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-gray-600 text-sm">
            &copy; {new Date().getFullYear()} Southwest Body &amp; Towing. All rights reserved.
          </p>
          <p className="text-gray-700 text-xs">Artesia, New Mexico</p>
        </div>
      </div>
    </footer>
  )
}
