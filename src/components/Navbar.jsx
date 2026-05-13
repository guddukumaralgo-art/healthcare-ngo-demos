import { memo, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Phone } from 'lucide-react'

const BTN_GRAD = {
  cyan:    'from-cyan-500 to-blue-500',
  rose:    'from-rose-500 to-pink-500',
  emerald: 'from-emerald-500 to-teal-500',
  sky:     'from-sky-500 to-indigo-500',
  navy:    'from-blue-800 to-blue-600',
  green:   'from-green-600 to-emerald-600',
  blue:    'from-blue-600 to-cyan-500',
  purple:  'from-purple-600 to-pink-500',
  yellow:  'from-amber-500 to-orange-500',
  brown:   'from-amber-700 to-orange-600',
  red:     'from-red-600 to-rose-500',
}

function Navbar({ data, accent = 'blue', isNGO = false }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const name = data?.clinic_name || data?.org_name || 'Demo Preview'
  const phone = data?.phone || ''
  const ctaLink = data?.cta_link || '#contact'
  const ctaLabel = isNGO ? 'Donate Now' : 'Book Now'

  const navLinks = isNGO
    ? ['About', 'Programs', 'Impact', 'Testimonials', 'Contact']
    : ['About', 'Services', 'Doctors', 'Testimonials', 'Contact']

  const btnGrad = BTN_GRAD[accent] || BTN_GRAD.blue

  return (
    <motion.nav
      initial={{ y: -72, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'glass-nav' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">

          {/* Logo / Name */}
          <a
            href="#"
            className="text-lg font-extrabold text-gray-900 tracking-tight"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {name}
          </a>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase()}`}
                className="text-sm font-medium text-gray-600 hover:text-gray-900 transition-colors relative group"
              >
                {link}
                <span className="absolute -bottom-0.5 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-gray-400 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-200 origin-center" />
              </a>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-3">
            {phone && (
              <a
                href={`tel:${phone}`}
                className="flex items-center gap-1.5 text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors"
              >
                <Phone size={14} />
                {phone}
              </a>
            )}
            <a
              href={ctaLink}
              target={ctaLink.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className={`btn-shimmer bg-gradient-to-r ${btnGrad} text-white text-sm font-bold px-5 py-2.5 rounded-2xl transition-all duration-200 shadow-lg hover:scale-105 hover:shadow-xl`}
            >
              {ctaLabel}
            </a>
          </div>

          {/* Mobile hamburger */}
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden p-2 rounded-xl text-gray-700 hover:bg-black/5 transition-colors"
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="md:hidden overflow-hidden glass-nav border-t border-white/20"
          >
            <div className="px-4 py-4 flex flex-col gap-1">
              {navLinks.map((link) => (
                <a
                  key={link}
                  href={`#${link.toLowerCase()}`}
                  onClick={() => setOpen(false)}
                  className="text-sm font-medium text-gray-700 py-2.5 px-3 rounded-xl hover:bg-black/5 transition-colors"
                >
                  {link}
                </a>
              ))}
              <a
                href={ctaLink}
                target={ctaLink.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className={`btn-shimmer bg-gradient-to-r ${btnGrad} text-white text-sm font-bold px-5 py-3 rounded-2xl text-center mt-2 shadow-lg`}
              >
                {ctaLabel}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

export default memo(Navbar)
