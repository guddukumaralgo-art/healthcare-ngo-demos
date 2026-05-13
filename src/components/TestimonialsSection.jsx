import { memo } from 'react'
import { motion } from 'framer-motion'
import { Star } from 'lucide-react'

const SAMPLE_TESTIMONIALS = [
  { name: 'Priya M.', role: 'Patient', text: 'Excellent service and very professional staff. Highly recommend to anyone seeking quality care.' },
  { name: 'Rahul S.', role: 'Patient', text: 'The team made me feel comfortable and the treatment was effective. Great experience overall.' },
  { name: 'Anjali K.', role: 'Patient', text: 'Very modern facilities and knowledgeable doctors. Will definitely return for future care.' },
  { name: 'Vikram P.', role: 'Patient', text: 'Quick appointments and thorough care. Best clinic in the area — I trust them completely.' },
  { name: 'Meera T.', role: 'Patient', text: 'I appreciate the personalised attention. The staff is warm, welcoming, and truly caring.' },
  { name: 'Suresh B.', role: 'Patient', text: 'Top quality treatment at reasonable rates. Very happy with the outstanding outcomes.' },
]

const CARD_HOVER = {
  cyan:    [0, 1.5, -1.5, 0, 1, -1],
  rose:    [0, -1.5, 1.5, 0, -1, 1],
  emerald: [0, 1.2, -1.2, 0, 1.2, -1.2],
  sky:     [0, -1, 1.5, 0, -1.5, 1],
  navy:    [0, 1, -1, 0, 1.5, -1.5],
  green:   [0, 1.5, -1, 0, 1, -1.5],
  blue:    [0, 1.5, -1.5, 0, 1, -1],
  purple:  [0, -1.5, 1, 0, -1, 1.5],
  yellow:  [0, 1, -1.5, 0, 1.5, -1],
  brown:   [0, 1.2, -1.2, 0, 1.5, -1.5],
  red:     [0, -1, 1.5, 0, 1, -1.5],
}

function TestimonialsSection({
  accent = 'blue',
  gradientFrom = 'from-blue-500',
  gradientTo = 'to-cyan-400',
  bgColor = 'bg-white',
  testimonials = SAMPLE_TESTIMONIALS,
  isNGO = false,
}) {
  const grad = `bg-gradient-to-br ${gradientFrom} ${gradientTo}`
  const rotations = CARD_HOVER[accent] || CARD_HOVER.blue

  return (
    <section id="testimonials" className={`py-16 sm:py-24 ${bgColor} section-wave`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center mb-14"
        >
          <span className={`inline-block text-xs font-bold uppercase tracking-[0.18em] text-gradient ${grad} mb-3`}>
            {isNGO ? 'Voices of Change' : 'Patient Stories'}
          </span>
          <h2
            className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-4 tracking-tight"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {isNGO ? 'Real Impact, Real Stories' : 'What Our Patients Say'}
          </h2>
          <span className="inline-block text-amber-700 text-xs font-semibold bg-amber-50 border border-amber-200/80 rounded-full px-4 py-1.5">
            Sample testimonials for preview purposes only
          </span>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.40, delay: Math.min(i, 2) * 0.09 }}
              whileHover={{
                y: -6,
                rotate: rotations[i % rotations.length],
                transition: { type: 'spring', stiffness: 300, damping: 20 },
              }}
              className="glass-card rounded-3xl p-6 shadow-sm hover:shadow-xl transition-shadow duration-300 will-change-transform relative overflow-hidden group"
            >
              {/* Large decorative quote mark */}
              <div
                className={`absolute -top-4 -left-2 text-[120px] font-black leading-none text-gradient ${grad} opacity-10 select-none pointer-events-none`}
                style={{ fontFamily: 'Georgia, serif' }}
                aria-hidden="true"
              >
                "
              </div>

              {/* Stars */}
              <div className="flex gap-0.5 mb-4 relative z-10">
                {[...Array(5)].map((_, j) => (
                  <Star key={j} size={13} className="text-amber-400 fill-amber-400" />
                ))}
              </div>

              <p className="text-gray-600 text-sm leading-relaxed mb-6 relative z-10 min-h-[4rem]">
                "{t.text}"
              </p>

              <div className="flex items-center gap-3 relative z-10">
                <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${gradientFrom} ${gradientTo} flex items-center justify-center flex-shrink-0 shadow-md`}>
                  <span className="text-white font-bold text-sm">{t.name[0]}</span>
                </div>
                <div>
                  <p className="font-bold text-gray-900 text-sm" style={{ fontFamily: 'var(--font-heading)' }}>
                    {t.name}
                  </p>
                  <p className="text-gray-400 text-xs">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default memo(TestimonialsSection)
