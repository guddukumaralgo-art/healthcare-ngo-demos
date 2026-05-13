import { memo } from 'react'

function Footer({
  data,
  accent = 'blue',
  gradientFrom = 'from-blue-500',
  gradientTo = 'to-cyan-400',
  isNGO = false,
}) {
  const name = data?.clinic_name || data?.org_name || 'Demo Preview'
  const phone = data?.phone || ''
  const email = data?.email || ''
  const address = data?.address || ''

  const year = new Date().getFullYear()
  const grad = `bg-gradient-to-r ${gradientFrom} ${gradientTo}`

  const navLinks = isNGO
    ? ['Home', 'About', 'Programs', 'Impact', 'Testimonials', 'Contact']
    : ['Home', 'About', 'Services', 'Doctors', 'Testimonials', 'Contact']

  return (
    <footer className="relative overflow-hidden">
      {/* Dark gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950" />
      {/* Subtle accent tint */}
      <div className={`absolute inset-0 bg-gradient-to-tr ${gradientFrom} ${gradientTo} opacity-[0.04]`} />
      {/* Top edge glow */}
      <div className={`absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent ${gradientFrom} ${gradientTo} to-transparent opacity-30`} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">

          {/* Brand */}
          <div>
            <h3
              className="text-xl font-extrabold text-white mb-3 tracking-tight"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {name}
            </h3>
            <p className="text-sm leading-relaxed text-gray-500 mb-4">
              {isNGO
                ? 'Working together for a better tomorrow. Every contribution makes a difference.'
                : 'Committed to delivering exceptional healthcare with compassion and expertise.'}
            </p>
            {address && <p className="text-xs text-gray-600 leading-relaxed">{address}</p>}
          </div>

          {/* Navigation */}
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.20em] text-gray-600 mb-5">Navigation</p>
            <ul className="space-y-2.5">
              {navLinks.map((link, i) => (
                <li key={link} className="flex items-center gap-3">
                  <span className={`text-xs font-bold text-transparent bg-clip-text ${grad}`}>
                    {(i + 1).toString().padStart(2, '0')}/
                  </span>
                  <a
                    href={`#${link.toLowerCase()}`}
                    className="text-sm text-gray-500 hover:text-white transition-colors duration-200"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.20em] text-gray-600 mb-5">Contact</p>
            <ul className="space-y-2.5">
              {email && (
                <li className="flex items-center gap-3">
                  <span className={`text-xs font-bold text-transparent bg-clip-text ${grad} flex-shrink-0`}>01/</span>
                  <a href={`mailto:${email}`} className="text-sm text-gray-500 hover:text-white transition-colors duration-200 truncate">
                    {email}
                  </a>
                </li>
              )}
              {phone && (
                <li className="flex items-center gap-3">
                  <span className={`text-xs font-bold text-transparent bg-clip-text ${grad} flex-shrink-0`}>02/</span>
                  <a href={`tel:${phone}`} className="text-sm text-gray-500 hover:text-white transition-colors duration-200">
                    {phone}
                  </a>
                </li>
              )}
              {address && (
                <li className="flex items-start gap-3">
                  <span className={`text-xs font-bold text-transparent bg-clip-text ${grad} flex-shrink-0 mt-0.5`}>03/</span>
                  <span className="text-sm text-gray-500 leading-relaxed">{address}</span>
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-700">
            © {year} {name}. Design preview only.
          </p>
          <p className="text-xs text-amber-600/80 bg-amber-950/30 border border-amber-800/30 rounded-full px-4 py-1.5 text-center">
            ⚠ Unofficial sample concept — created for design preview only.
          </p>
        </div>
      </div>
    </footer>
  )
}

export default memo(Footer)
