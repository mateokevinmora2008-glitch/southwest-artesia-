const services = [
  {
    title: '24/7 Emergency Towing',
    desc: 'Stranded at any hour? We respond fast, day or night. No extra charge for nights or weekends.',
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18 18.5a1.5 1.5 0 0 1-1.5-1.5 1.5 1.5 0 0 1 1.5-1.5 1.5 1.5 0 0 1 1.5 1.5 1.5 1.5 0 0 1-1.5 1.5M19.5 9.5l1.96 2.5H17V9.5h2.5M6 18.5A1.5 1.5 0 0 1 4.5 17 1.5 1.5 0 0 1 6 15.5 1.5 1.5 0 0 1 7.5 17 1.5 1.5 0 0 1 6 18.5M20 8h-3V4H3c-1.11 0-2 .89-2 2v11h2a3 3 0 0 0 3 3 3 3 0 0 0 3-3h6a3 3 0 0 0 3 3 3 3 0 0 0 3-3h2v-5l-3-4z"/>
      </svg>
    ),
  },
  {
    title: 'Collision Repair',
    desc: 'Expert frame straightening and structural repairs to restore your vehicle after an accident.',
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.5 15.5c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5-1.5.67-1.5 1.5.67 1.5 1.5 1.5zm-11 0c.83 0 1.5-.67 1.5-1.5S7.33 12.5 6.5 12.5 5 13.17 5 14s.67 1.5 1.5 1.5zM18.92 6c-.2-.58-.76-1-1.42-1H6.5c-.66 0-1.22.42-1.42 1L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-6zM6.5 7h11l1.08 3.11L20 11H4l.42-1L6.5 7z"/>
      </svg>
    ),
  },
  {
    title: 'Auto Body Work',
    desc: 'Dent removal, paint matching, and panel repairs. We make your car look like new again.',
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M7 14c-1.66 0-3 1.34-3 3 0 1.31-1.16 2-2 2 .92 1.22 2.49 2 4 2 2.21 0 4-1.79 4-4 0-1.66-1.34-3-3-3zm13.71-9.37-1.34-1.34a1 1 0 0 0-1.41 0L9 12.25 11.75 15l8.96-8.96a1 1 0 0 0 0-1.41z"/>
      </svg>
    ),
  },
  {
    title: 'Roadside Assistance',
    desc: 'Flat tire, dead battery, locked out, or out of gas — we have you covered wherever you are.',
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z"/>
      </svg>
    ),
  },
  {
    title: 'Local Towing',
    desc: 'Quick and reliable towing anywhere in Artesia, Carlsbad, and throughout Eddy County.',
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5a2.5 2.5 0 0 1 0-5 2.5 2.5 0 0 1 0 5z"/>
      </svg>
    ),
  },
  {
    title: 'Long Distance Towing',
    desc: 'Need transport beyond Eddy County? We handle long-distance hauls throughout New Mexico.',
    icon: (
      <svg className="w-7 h-7" viewBox="0 0 24 24" fill="currentColor">
        <path d="M1 9l2 2c4.97-4.97 11.26-6.62 17.29-5.04L22 4c-7.36-2.07-15.08-.23-21 5zm8 8l3 3 3-3a4.237 4.237 0 0 0-6 0zm-4-4 2 2a7.074 7.074 0 0 1 10 0l2-2C15.14 9.14 8.86 9.14 5 13z"/>
      </svg>
    ),
  },
]

export default function Services() {
  return (
    <section id="services" className="bg-white py-20 sm:py-28">
      <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
        {/* Section header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 bg-gold-500/10 rounded-full px-4 py-1.5 mb-4">
            <span className="text-gold-600 text-sm font-bold uppercase tracking-wider">What We Do</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-navy-900 mb-4">
            Our Services
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto">
            From emergency towing to full collision repair, Southwest Body &amp; Towing has everything you need.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((s) => (
            <div key={s.title}
              className="group bg-gray-50 hover:bg-navy-950 border border-gray-100 hover:border-gold-500/30 rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-navy-950/20">
              <div className="w-14 h-14 bg-gold-500/15 group-hover:bg-gold-500 rounded-xl flex items-center justify-center mb-5 transition-colors duration-300">
                <span className="text-gold-600 group-hover:text-navy-950 transition-colors duration-300">
                  {s.icon}
                </span>
              </div>
              <h3 className="text-lg font-bold text-navy-900 group-hover:text-white mb-2 transition-colors duration-300">
                {s.title}
              </h3>
              <p className="text-gray-500 group-hover:text-gray-300 text-sm leading-relaxed transition-colors duration-300">
                {s.desc}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
