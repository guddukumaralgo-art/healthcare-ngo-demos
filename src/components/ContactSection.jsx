import { memo } from 'react'
import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, ExternalLink } from 'lucide-react'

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

function ContactSection({
  data,
  accent = 'blue',
  gradientFrom = 'from-blue-500',
  gradientTo = 'to-cyan-400',
  bgColor = 'bg-white',
  isNGO = false,
}) {
  const name = data?.clinic_name || data?.org_name || 'Demo Preview'
  const phone = data?.phone || '+91 98765 43210'
  const email = data?.email || 'info@example.com'
  const address = data?.address || 'Sample Address, City, India'
  const ctaLink = data?.cta_link || '#'

  const grad = `bg-gradient-to-br ${gradientFrom} ${gradientTo}`
  const btnGrad = BTN_GRAD[accent] || BTN_GRAD.blue

  const infoItems = [
    { icon: Phone, label: 'Call Us', value: phone, href: `tel:${phone}` },
    { icon: Mail, label: 'Email Us', value: email, href: `mailto:${email}` },
    { icon: MapPin, label: 'Address', value: address, href: null },
    { icon: Clock, label: 'Working Hours', value: 'Mon – Sat: 9am – 7pm', href: null },
  ]

  return (
    <section id="contact" className={`py-16 sm:py-24 ${bgColor} section-wave`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center mb-14"
        >
          <span className={`inline-block text-xs font-bold uppercase tracking-[0.18em] text-gradient ${grad} mb-3`}>
            Get in Touch
          </span>
          <h2
            className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {isNGO ? 'Connect With Us' : 'Visit or Contact Us'}
          </h2>
          <p className="text-gray-500 text-lg">
            {name} — {isNGO ? "let's collaborate for change." : "we're here to help."}
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Info cards */}
          <motion.div
            initial={{ opacity: 0, x: -18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.50 }}
            className="space-y-4"
          >
            {infoItems.map(({ icon: Icon, label, value, href }) => (
              <div key={label} className="glass-card rounded-2xl p-5 flex items-start gap-4">
                <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${gradientFrom} ${gradientTo} flex items-center justify-center flex-shrink-0 shadow-md`}>
                  <Icon size={17} className="text-white" />
                </div>
                <div>
                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-0.5">{label}</p>
                  {href ? (
                    <a href={href} className="text-gray-900 font-semibold hover:underline text-sm">{value}</a>
                  ) : (
                    <p className="text-gray-900 font-semibold text-sm">{value}</p>
                  )}
                </div>
              </div>
            ))}

            <a
              href={ctaLink}
              target={ctaLink.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              className={`btn-shimmer flex items-center justify-center gap-2 bg-gradient-to-r ${btnGrad} text-white font-bold px-8 py-4 rounded-2xl w-full transition-all duration-200 shadow-xl hover:scale-[1.02] hover:shadow-2xl`}
            >
              <ExternalLink size={17} />
              {isNGO ? 'Contact / Donate' : 'Book via WhatsApp'}
            </a>
          </motion.div>

          {/* Map placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.50 }}
            className={`rounded-3xl overflow-hidden bg-gradient-to-br ${gradientFrom} ${gradientTo} p-[2px] shadow-xl min-h-64`}
          >
            <div className="w-full h-full rounded-3xl bg-gray-100 flex items-center justify-center min-h-72 relative">
              <div className="text-center">
                <MapPin size={38} className="text-gray-300 mx-auto mb-3" />
                <p className="text-gray-400 font-semibold text-sm">Map Preview</p>
                <p className="text-gray-300 text-xs mt-1 px-8">{address}</p>
              </div>
              <a
                href={`https://maps.google.com/?q=${encodeURIComponent(address)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="absolute bottom-4 right-4 text-xs text-gray-400 hover:text-gray-600 underline"
              >
                Open in Google Maps
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default memo(ContactSection)
