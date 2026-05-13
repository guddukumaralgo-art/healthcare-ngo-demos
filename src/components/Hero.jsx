import { memo } from 'react'
import { motion } from 'framer-motion'
import { Star, ArrowRight, CheckCircle2 } from 'lucide-react'
import SafeImage from './SafeImage'

const ACCENT_GLOW = {
  cyan:    'rgba(6,182,212,0.35)',
  rose:    'rgba(244,63,94,0.35)',
  emerald: 'rgba(16,185,129,0.35)',
  sky:     'rgba(14,165,233,0.35)',
  navy:    'rgba(30,64,175,0.35)',
  green:   'rgba(22,163,74,0.35)',
  blue:    'rgba(59,130,246,0.35)',
  purple:  'rgba(147,51,234,0.35)',
  yellow:  'rgba(245,158,11,0.35)',
  brown:   'rgba(180,83,9,0.35)',
  red:     'rgba(220,38,38,0.35)',
}

const ACCENT_GRAD = {
  cyan:    'from-cyan-500 to-blue-400',
  rose:    'from-rose-500 to-pink-400',
  emerald: 'from-emerald-500 to-teal-400',
  sky:     'from-sky-500 to-indigo-400',
  navy:    'from-blue-800 to-blue-600',
  green:   'from-green-600 to-emerald-400',
  blue:    'from-blue-600 to-cyan-400',
  purple:  'from-purple-600 to-pink-400',
  yellow:  'from-amber-500 to-yellow-400',
  brown:   'from-amber-700 to-orange-500',
  red:     'from-red-600 to-rose-400',
}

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

const SHADOW_COL = {
  cyan:    'shadow-cyan-400/30',
  rose:    'shadow-rose-400/30',
  emerald: 'shadow-emerald-400/30',
  sky:     'shadow-sky-400/30',
  navy:    'shadow-blue-700/30',
  green:   'shadow-green-500/30',
  blue:    'shadow-blue-500/30',
  purple:  'shadow-purple-500/30',
  yellow:  'shadow-amber-400/30',
  brown:   'shadow-amber-700/30',
  red:     'shadow-red-500/30',
}

function Hero({
  data,
  accent = 'blue',
  gradientFrom = 'from-blue-500',
  gradientTo = 'to-cyan-400',
  bgFrom = 'from-blue-50',
  bgMid = 'via-white',
  bgTo = 'to-cyan-50',
  isNGO = false,
  stats = [],
  trustBadges = [],
}) {
  const name = data?.clinic_name || data?.org_name || 'Demo Preview'
  const doctorName = data?.doctor_name || ''
  const headline = data?.headline || 'Exceptional Care, Every Step'
  const subheadline = data?.subheadline || 'Premium healthcare services tailored for you.'
  const cta = data?.cta_link || '#contact'
  const ctaLabel = isNGO ? 'Join Our Mission' : 'Book Appointment'
  const photo = data?.profile_photo_url
  const banner = data?.banner_image_url
  const businessType = data?.business_type || 'hospital'

  const words = headline.split(' ')
  const midPoint = Math.ceil(words.length / 2)

  const defaultStats = stats.length ? stats : [
    { value: '5,000+', label: 'Happy Patients' },
    { value: '15 Yrs', label: 'Experience' },
    { value: '4.9★', label: 'Rating' },
  ]

  const defaultBadges = trustBadges.length ? trustBadges : [
    'Certified Specialists',
    'Modern Equipment',
    'Personalised Care',
  ]

  const grad = ACCENT_GRAD[accent] || ACCENT_GRAD.blue
  const btnGrad = BTN_GRAD[accent] || BTN_GRAD.blue
  const shadowCol = SHADOW_COL[accent] || SHADOW_COL.blue
  const glowColor = ACCENT_GLOW[accent] || ACCENT_GLOW.blue

  /* Mesh background radial stops — unique per accent */
  const meshStyle = {
    background: [
      `radial-gradient(ellipse at 15% 40%, ${glowColor.replace('0.35', '0.12')} 0%, transparent 55%)`,
      `radial-gradient(ellipse at 85% 15%, ${glowColor.replace('0.35', '0.10')} 0%, transparent 50%)`,
      `radial-gradient(ellipse at 55% 85%, ${glowColor.replace('0.35', '0.07')} 0%, transparent 45%)`,
    ].join(', '),
  }

  return (
    <section
      id="home"
      className={`relative min-h-screen flex items-center bg-gradient-to-br ${bgFrom} ${bgMid} ${bgTo} overflow-hidden pt-16 grain-overlay`}
    >
      {/* Mesh overlay */}
      <div className="absolute inset-0 pointer-events-none" style={meshStyle} />

      {/* CSS-only background blobs — no JS animation cost */}
      <div
        className={`absolute top-[-8%] right-[-4%] w-[420px] h-[420px] bg-gradient-to-br ${grad} opacity-[0.15] blob pointer-events-none`}
        style={{ animationDuration: '14s' }}
      />
      <div
        className={`absolute bottom-[-8%] left-[-4%] w-[340px] h-[340px] bg-gradient-to-br ${grad} opacity-[0.10] blob pointer-events-none`}
        style={{ animationDuration: '18s', animationDelay: '-6s' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full relative z-10">
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* ── Left content ─────────────────────────────────── */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-7 text-sm font-medium text-gray-600 will-change-transform"
            >
              <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${grad} animate-pulse`} />
              {isNGO ? 'NGO · Sample Preview' : `${data?.specialty || 'Healthcare'} · Sample Preview`}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08 }}
              className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-extrabold text-gray-900 leading-[1.05] tracking-tight mb-6 will-change-transform"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {words.map((word, i) => (
                i === midPoint - 1 ? (
                  <span
                    key={i}
                    className={`text-gradient bg-gradient-to-r ${grad}`}
                    style={{ filter: `drop-shadow(0 0 18px ${glowColor})` }}
                  >
                    {word}{' '}
                  </span>
                ) : (
                  <span key={i}>{word} </span>
                )
              ))}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.16 }}
              className="text-lg sm:text-xl text-gray-500 mb-9 leading-relaxed max-w-lg will-change-opacity"
            >
              {subheadline}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.22 }}
              className="flex flex-wrap gap-4 mb-8 will-change-transform"
            >
              <a
                href={cta}
                target={cta.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                className={`btn-shimmer inline-flex items-center gap-2 bg-gradient-to-r ${btnGrad} text-white font-bold px-8 py-4 rounded-2xl transition-all duration-200 shadow-2xl ${shadowCol} hover:scale-105 hover:shadow-2xl`}
              >
                {ctaLabel}
                <ArrowRight size={18} />
              </a>
              <a
                href="#about"
                className="inline-flex items-center gap-2 glass text-gray-700 font-semibold px-8 py-4 rounded-2xl hover:bg-white/80 transition-all duration-200 hover:scale-105"
              >
                Learn More
              </a>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.30 }}
              className="flex flex-wrap gap-3"
            >
              {defaultBadges.map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 text-sm text-gray-600 glass rounded-full px-3 py-1.5"
                >
                  <CheckCircle2 size={13} className="text-green-500 flex-shrink-0" />
                  {badge}
                </span>
              ))}
            </motion.div>
          </div>

          {/* ── Right — image + floating cards ───────────────── */}
          <div className="relative mt-8 lg:mt-0">
            <motion.div
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="relative rounded-3xl overflow-hidden shadow-2xl will-change-transform"
            >
              <SafeImage
                src={banner || photo}
                alt={name}
                businessType={businessType}
                className="w-full h-72 sm:h-96 lg:h-[500px] object-cover"
                width={800}
                eager
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent" />
            </motion.div>

            {/* Floating stats card — CSS animation only */}
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.4 }}
              className="animate-float-stats absolute -bottom-6 -left-4 sm:-left-8 glass rounded-2xl p-4 shadow-2xl min-w-52 will-change-transform"
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="flex">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} size={12} className="text-amber-400 fill-amber-400" />
                  ))}
                </div>
                <span className="text-xs font-semibold text-gray-700">5.0</span>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {defaultStats.map((s) => (
                  <div key={s.label} className="text-center">
                    <div className={`text-base font-extrabold text-gradient bg-gradient-to-r ${grad}`}
                         style={{ fontFamily: 'var(--font-heading)' }}>
                      {s.value}
                    </div>
                    <div className="text-[10px] text-gray-500 mt-0.5 leading-tight">{s.label}</div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Doctor name tag */}
            {doctorName && (
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.48 }}
                className="absolute top-4 right-4 glass rounded-xl px-4 py-2.5 shadow-lg will-change-transform"
              >
                <p className="text-[10px] text-gray-400 uppercase tracking-wide">Your specialist</p>
                <p className="text-sm font-bold text-gray-900" style={{ fontFamily: 'var(--font-heading)' }}>
                  {doctorName}
                </p>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

export default memo(Hero)
