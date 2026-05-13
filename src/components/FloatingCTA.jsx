import { memo } from 'react'
import { motion } from 'framer-motion'
import { MessageCircle, Phone, Heart } from 'lucide-react'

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

const PULSE_COLOR = {
  cyan:    'rgba(6,182,212,0.45)',
  rose:    'rgba(244,63,94,0.45)',
  emerald: 'rgba(16,185,129,0.45)',
  sky:     'rgba(14,165,233,0.45)',
  navy:    'rgba(30,64,175,0.45)',
  green:   'rgba(22,163,74,0.45)',
  blue:    'rgba(59,130,246,0.45)',
  purple:  'rgba(147,51,234,0.45)',
  yellow:  'rgba(245,158,11,0.45)',
  brown:   'rgba(180,83,9,0.45)',
  red:     'rgba(220,38,38,0.45)',
}

function FloatingCTA({ data, accent = 'blue', isNGO = false }) {
  const phone = data?.phone || ''
  const ctaLink = data?.cta_link || (phone ? `https://wa.me/${phone.replace(/\D/g, '')}` : '#contact')

  const btnGrad = BTN_GRAD[accent] || BTN_GRAD.blue
  const pulseColor = PULSE_COLOR[accent] || PULSE_COLOR.blue

  const Icon = isNGO ? Heart : MessageCircle
  const label = isNGO ? 'Donate / Contact' : 'WhatsApp Us'

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ delay: 1.2, type: 'spring', stiffness: 220, damping: 18 }}
      className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2"
    >
      {/* Call button (healthcare only) */}
      {phone && !isNGO && (
        <motion.a
          href={`tel:${phone}`}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="glass rounded-full shadow-xl px-4 py-2 flex items-center gap-2 text-sm font-semibold text-gray-700 hover:text-gray-900 transition-colors border border-white/40 will-change-transform"
        >
          <Phone size={14} className="text-green-500" />
          Call Now
        </motion.a>
      )}

      {/* Primary CTA — CSS pulse every 3s */}
      <motion.a
        href={ctaLink}
        target={ctaLink.startsWith('http') ? '_blank' : undefined}
        rel="noopener noreferrer"
        whileHover={{ scale: 1.06 }}
        whileTap={{ scale: 0.95 }}
        className={`btn-shimmer animate-cta-pulse bg-gradient-to-r ${btnGrad} text-white font-bold px-5 py-3.5 rounded-full flex items-center gap-2.5 transition-transform duration-200 will-change-transform`}
        style={{ '--pulse-color': pulseColor }}
      >
        <Icon size={20} />
        <span className="hidden sm:inline">{label}</span>
      </motion.a>
    </motion.div>
  )
}

export default memo(FloatingCTA)
