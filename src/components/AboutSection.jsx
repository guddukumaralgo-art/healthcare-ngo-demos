import { memo } from 'react'
import { motion } from 'framer-motion'
import { Award, Clock, Users } from 'lucide-react'
import SafeImage from './SafeImage'

function AboutSection({
  data,
  accent = 'blue',
  gradientFrom = 'from-blue-500',
  gradientTo = 'to-cyan-400',
  bgColor = 'bg-gray-50',
  title = 'About Us',
  isNGO = false,
  highlights = [],
}) {
  const name = data?.clinic_name || data?.org_name || ''
  const doctorName = data?.doctor_name || ''
  const specialty = data?.specialty || ''
  const about = data?.about || `${name} is dedicated to providing exceptional care to our community.`
  const photo = data?.profile_photo_url
  const businessType = data?.business_type || 'hospital'

  const initials = doctorName
    ? doctorName.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()
    : name.split(' ').map((w) => w[0]).join('').slice(0, 2).toUpperCase()

  const defaultHighlights = highlights.length ? highlights : [
    { icon: Award, label: isNGO ? 'Years Active' : 'Years Experience', value: '15+' },
    { icon: Users, label: isNGO ? 'Lives Impacted' : 'Happy Patients', value: '5,000+' },
    { icon: Clock, label: isNGO ? 'Active Programs' : 'Daily Appointments', value: isNGO ? '12' : '30+' },
  ]

  const grad = `bg-gradient-to-br ${gradientFrom} ${gradientTo}`

  return (
    <section id="about" className={`py-16 sm:py-24 ${bgColor} section-wave`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 items-center">

          {/* Photo / Avatar */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
            className="relative will-change-transform"
          >
            {photo && photo !== 'undefined' && photo !== 'null' && photo !== '' ? (
              <div className={`p-[2px] rounded-3xl bg-gradient-to-br ${gradientFrom} ${gradientTo} shadow-2xl`}>
                <div className="rounded-3xl overflow-hidden">
                  <SafeImage
                    src={photo}
                    alt={doctorName || name}
                    businessType={businessType}
                    className="w-full h-96 object-cover"
                    width={600}
                  />
                </div>
              </div>
            ) : (
              <div className={`rounded-3xl bg-gradient-to-br ${gradientFrom} ${gradientTo} p-[2px] shadow-2xl`}>
                <div className="rounded-3xl bg-white/15 backdrop-blur-sm h-80 flex items-center justify-center">
                  <div className="text-center">
                    <div className="w-28 h-28 rounded-full bg-white/25 flex items-center justify-center mx-auto mb-4 shadow-xl">
                      <span
                        className="text-4xl font-black text-white"
                        style={{ fontFamily: 'var(--font-heading)' }}
                      >
                        {initials}
                      </span>
                    </div>
                    <p className="text-white font-bold text-xl" style={{ fontFamily: 'var(--font-heading)' }}>
                      {doctorName || name}
                    </p>
                    {specialty && <p className="text-white/70 text-sm mt-1">{specialty}</p>}
                  </div>
                </div>
              </div>
            )}

            {/* Floating tag */}
            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35 }}
              className="animate-float absolute -bottom-5 -right-4 sm:-right-6 glass rounded-2xl px-5 py-3.5 shadow-xl will-change-transform"
            >
              <p className="text-[10px] text-gray-400 uppercase tracking-wide mb-0.5">
                {isNGO ? 'Founded by' : 'Your Specialist'}
              </p>
              <p className="font-extrabold text-gray-900 text-sm" style={{ fontFamily: 'var(--font-heading)' }}>
                {doctorName || name}
              </p>
              {specialty && <p className="text-xs text-gray-500 mt-0.5">{specialty}</p>}
            </motion.div>
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.55 }}
          >
            <span className={`inline-block text-xs font-bold uppercase tracking-[0.18em] text-gradient ${grad} mb-3`}>
              {isNGO ? 'Our Story' : 'Meet the Team'}
            </span>
            <h2
              className="text-3xl sm:text-4xl font-extrabold text-gray-900 mb-5 tracking-tight leading-snug"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              {title}
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">{about}</p>

            <div className="grid grid-cols-3 gap-4 mb-7">
              {defaultHighlights.map(({ icon: Icon, label, value }) => (
                <div key={label} className="glass-card rounded-2xl p-4 text-center">
                  <Icon size={18} className="mx-auto mb-2 text-gray-400" />
                  <div
                    className={`text-xl font-extrabold text-gradient ${grad}`}
                    style={{ fontFamily: 'var(--font-heading)' }}
                  >
                    {value}
                  </div>
                  <div className="text-xs text-gray-500 mt-1 leading-tight">{label}</div>
                </div>
              ))}
            </div>

            <p className="text-xs text-gray-400 italic">* Sample data for preview purposes only.</p>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default memo(AboutSection)
