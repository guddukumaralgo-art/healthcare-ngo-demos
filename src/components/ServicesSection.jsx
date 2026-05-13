import { memo } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

const CARD_GLOW = {
  cyan:    'linear-gradient(135deg, rgba(6,182,212,0.30) 0%, rgba(59,130,246,0.15) 60%, transparent 100%)',
  rose:    'linear-gradient(135deg, rgba(244,63,94,0.28) 0%, rgba(236,72,153,0.15) 60%, transparent 100%)',
  emerald: 'linear-gradient(135deg, rgba(16,185,129,0.28) 0%, rgba(20,184,166,0.15) 60%, transparent 100%)',
  sky:     'linear-gradient(135deg, rgba(14,165,233,0.28) 0%, rgba(99,102,241,0.15) 60%, transparent 100%)',
  navy:    'linear-gradient(135deg, rgba(30,64,175,0.28) 0%, rgba(15,118,110,0.15) 60%, transparent 100%)',
  green:   'linear-gradient(135deg, rgba(22,163,74,0.28) 0%, rgba(16,185,129,0.15) 60%, transparent 100%)',
  blue:    'linear-gradient(135deg, rgba(59,130,246,0.28) 0%, rgba(6,182,212,0.15) 60%, transparent 100%)',
  purple:  'linear-gradient(135deg, rgba(147,51,234,0.28) 0%, rgba(236,72,153,0.15) 60%, transparent 100%)',
  yellow:  'linear-gradient(135deg, rgba(245,158,11,0.30) 0%, rgba(249,115,22,0.15) 60%, transparent 100%)',
  brown:   'linear-gradient(135deg, rgba(180,83,9,0.30) 0%, rgba(234,88,12,0.15) 60%, transparent 100%)',
  red:     'linear-gradient(135deg, rgba(220,38,38,0.28) 0%, rgba(244,63,94,0.15) 60%, transparent 100%)',
}

const HOVER_SHADOW = {
  cyan:    '0 20px 50px -10px rgba(6,182,212,0.25)',
  rose:    '0 20px 50px -10px rgba(244,63,94,0.25)',
  emerald: '0 20px 50px -10px rgba(16,185,129,0.25)',
  sky:     '0 20px 50px -10px rgba(14,165,233,0.25)',
  navy:    '0 20px 50px -10px rgba(30,64,175,0.25)',
  green:   '0 20px 50px -10px rgba(22,163,74,0.25)',
  blue:    '0 20px 50px -10px rgba(59,130,246,0.25)',
  purple:  '0 20px 50px -10px rgba(147,51,234,0.25)',
  yellow:  '0 20px 50px -10px rgba(245,158,11,0.25)',
  brown:   '0 20px 50px -10px rgba(180,83,9,0.25)',
  red:     '0 20px 50px -10px rgba(220,38,38,0.25)',
}

const ICON_BG = {
  cyan:    'bg-cyan-50 text-cyan-600',
  rose:    'bg-rose-50 text-rose-600',
  emerald: 'bg-emerald-50 text-emerald-600',
  sky:     'bg-sky-50 text-sky-600',
  navy:    'bg-blue-50 text-blue-800',
  green:   'bg-green-50 text-green-600',
  blue:    'bg-blue-50 text-blue-600',
  purple:  'bg-purple-50 text-purple-600',
  yellow:  'bg-amber-50 text-amber-600',
  brown:   'bg-amber-50 text-amber-700',
  red:     'bg-red-50 text-red-600',
}

/* Stagger only first 4 cards; rest come in together to save animation budget */
const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.42, delay: Math.min(i, 3) * 0.08, ease: 'easeOut' },
  }),
}

function ServicesSection({
  data,
  accent = 'blue',
  gradientFrom = 'from-blue-500',
  gradientTo = 'to-cyan-400',
  services = [],
  sectionTitle = 'Our Services',
  sectionSubtitle = 'Comprehensive care tailored to your needs',
  icons = [],
}) {
  const rawServices = data?.services || ''
  const serviceList = services.length
    ? services
    : rawServices
      ? rawServices.split('|').map((s) => s.trim()).filter(Boolean)
      : ['Service 1', 'Service 2', 'Service 3', 'Service 4']

  const grad = `bg-gradient-to-br ${gradientFrom} ${gradientTo}`
  const cardGlow = CARD_GLOW[accent] || CARD_GLOW.blue
  const hoverShadow = HOVER_SHADOW[accent] || HOVER_SHADOW.blue
  const iconBg = ICON_BG[accent] || ICON_BG.blue

  return (
    <section id="services" className="py-16 sm:py-24 bg-white section-wave">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center mb-14"
        >
          <span className={`inline-block text-xs font-bold uppercase tracking-[0.18em] text-gradient ${grad} mb-3`}>
            What We Offer
          </span>
          <h2
            className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {sectionTitle}
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto leading-relaxed">{sectionSubtitle}</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {serviceList.map((service, i) => {
            const Icon = icons[i] || null
            return (
              <motion.div
                key={service}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={cardVariants}
                className="card-glow-wrap group cursor-default will-change-transform"
                style={{ '--card-glow-gradient': cardGlow }}
                whileHover={{ y: -7, boxShadow: hoverShadow }}
                transition={{ type: 'spring', stiffness: 260, damping: 22 }}
              >
                <div className="glass-card rounded-3xl p-6 h-full transition-all duration-300 group-hover:bg-white/75 group-hover:backdrop-blur-2xl">
                  {Icon ? (
                    <div className={`w-12 h-12 rounded-2xl ${iconBg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-200`}>
                      <Icon size={22} />
                    </div>
                  ) : (
                    <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${gradientFrom} ${gradientTo} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-200 shadow-md`}>
                      <span className="text-white font-black text-sm" style={{ fontFamily: 'var(--font-heading)' }}>
                        {(i + 1).toString().padStart(2, '0')}
                      </span>
                    </div>
                  )}
                  <h3
                    className="font-bold text-gray-900 text-base mb-2 leading-snug"
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {service}
                  </h3>
                  <p className="text-sm text-gray-500 leading-relaxed">
                    Professional {service.toLowerCase()} with state-of-the-art technology and expert care.
                  </p>
                  <div className="mt-4 flex items-center gap-1 text-xs font-semibold text-gray-400 group-hover:text-gray-600 transition-colors">
                    Learn more <ArrowRight size={11} />
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default memo(ServicesSection)
