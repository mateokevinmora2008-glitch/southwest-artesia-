import { STATS, DOT_NUMBER } from '../config/business'

const highlights = [
  'Locally owned and operated since 1995',
  'BBB Accredited Business since 2020',
  `Licensed & insured — DOT# ${DOT_NUMBER}`,
  'Transparent pricing, no hidden fees',
  'Insurance claims assistance available',
]

export default function About() {
  return (
    <section id="about" className="bg-navy-950 py-20 sm:py-28 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 items-center">

          {/* Text content */}
          <div>
            <div className="inline-flex items-center gap-2 bg-gold-500/10 border border-gold-500/20 rounded-full px-4 py-1.5 mb-6">
              <span className="text-gold-400 text-sm font-bold uppercase tracking-wider">About Us</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-6 leading-tight">
              Artesia&rsquo;s Own<br />
              <span className="text-gold-500">Auto Body &amp; Towing</span>
            </h2>
            <div className="space-y-4 text-gray-300 text-base sm:text-lg leading-relaxed">
              <p>
                Southwest Body &amp; Towing, Inc. has been proudly serving Artesia and the greater Eddy County
                area for over 31 years. Locally owned and operated, we&rsquo;re your neighbors — and we treat
                every customer like family.
              </p>
              <p>
                Whether you&rsquo;re stuck on the side of the road at 2 AM or need expert collision repair for
                your car, truck, or big rig, our experienced team responds fast and delivers quality work every
                time. No surprises, no runaround — just honest service at a fair price.
              </p>
              <p>
                We serve Artesia, Carlsbad, Hope, Lakewood, and all communities throughout Eddy County from our
                two New Mexico locations.
              </p>
            </div>

            {/* Key points */}
            <ul className="mt-8 space-y-3">
              {highlights.map(item => (
                <li key={item} className="flex items-start gap-3 text-gray-300">
                  <span className="mt-1 flex-shrink-0 w-5 h-5 bg-gold-500 rounded-full flex items-center justify-center">
                    <svg className="w-3 h-3 text-navy-950" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3} aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                    </svg>
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-5">
            {STATS.map(s => (
              <div key={s.label}
                className="bg-navy-900 border border-white/10 rounded-2xl p-8 text-center hover:border-gold-500/40 transition-colors">
                <div className="text-4xl sm:text-5xl font-black text-gold-500 mb-2">{s.value}</div>
                <div className="text-gray-400 font-medium text-sm">{s.label}</div>
              </div>
            ))}

            {/* Service area */}
            <div className="col-span-2 bg-navy-900 border border-white/10 rounded-2xl p-8 text-center hover:border-gold-500/40 transition-colors">
              <div className="flex items-center justify-center gap-3 mb-3">
                <svg className="w-6 h-6 text-gold-500" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z"/>
                </svg>
                <span className="text-white font-bold text-lg">Service Area</span>
              </div>
              <p className="text-gray-400 text-sm">
                Artesia · Carlsbad · Hope · Lakewood<br />
                <span className="text-gray-500 text-xs mt-1 block">All of Eddy County, New Mexico</span>
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
