import { memo } from 'react'
import { motion } from 'framer-motion'

function WhyChooseUs({
  accent = 'blue',
  gradientFrom = 'from-blue-500',
  gradientTo = 'to-cyan-400',
  bgFrom = 'from-blue-600',
  bgTo = 'to-cyan-500',
  reasons = [],
  stats = [],
  title = 'Why Choose Us',
  subtitle = 'We combine expertise, technology and compassion to deliver the best outcomes.',
  isNGO = false,
}) {
  const defaultReasons = reasons.length ? reasons : [
    { title: 'Expert Team', desc: 'Qualified and experienced professionals dedicated to your care.' },
    { title: 'Modern Technology', desc: 'State-of-the-art equipment for accurate diagnosis and treatment.' },
    { title: 'Personalised Approach', desc: 'Every patient receives a customised care plan.' },
    { title: isNGO ? 'Community Driven' : 'Transparent Pricing', desc: isNGO ? 'Grassroots approach ensuring real community impact.' : 'Clear, honest pricing with no hidden charges.' },
  ]

  const defaultStats = stats.length ? stats : [
    { value: '98%', label: isNGO ? 'Program Success Rate' : 'Patient Satisfaction' },
    { value: '5,000+', label: isNGO ? 'Lives Touched' : 'Patients Served' },
    { value: '15+', label: 'Years of Excellence' },
    { value: isNGO ? '20+' : '30+', label: isNGO ? 'Active Programs' : 'Specialist Doctors' },
  ]

  return (
    <section id="whychooseus" className={`relative py-16 sm:py-24 bg-gradient-to-br ${bgFrom} ${bgTo} overflow-hidden section-wave`}>
      <div className="absolute inset-0 bg-black/10 pointer-events-none" />
      <div
        className={`absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 blob pointer-events-none`}
        style={{ animationDuration: '16s' }}
      />
      <div
        className="absolute bottom-0 left-0 w-72 h-72 bg-white/[0.03] blob pointer-events-none"
        style={{ animationDuration: '20s', animationDelay: '-8s' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center mb-14"
        >
          <h2
            className="text-3xl sm:text-4xl font-extrabold text-white mb-4 tracking-tight"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            {title}
          </h2>
          <p className="text-white/65 text-lg max-w-xl mx-auto">{subtitle}</p>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-14">
          {defaultStats.map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.40, delay: i * 0.07 }}
              className="text-center glass-dark rounded-2xl p-6"
            >
              <div
                className="text-3xl sm:text-4xl font-extrabold text-white mb-1"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {s.value}
              </div>
              <div className="text-white/55 text-sm">{s.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Reasons */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {defaultReasons.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.40, delay: i * 0.07 }}
              whileHover={{ y: -4 }}
              className="glass-dark rounded-2xl p-6 hover:bg-white/[0.12] transition-colors will-change-transform"
            >
              <div
                className="w-10 h-10 rounded-xl bg-white/15 flex items-center justify-center mb-4 font-extrabold text-white text-sm"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {(i + 1).toString().padStart(2, '0')}
              </div>
              <h3
                className="font-bold text-white text-base mb-2 leading-snug"
                style={{ fontFamily: 'var(--font-heading)' }}
              >
                {r.title}
              </h3>
              <p className="text-white/55 text-sm leading-relaxed">{r.desc}</p>
            </motion.div>
          ))}
        </div>

        <p className="text-center text-white/25 text-xs mt-10">
          * Sample data for preview purposes only.
        </p>
      </div>
    </section>
  )
}

export default memo(WhyChooseUs)
