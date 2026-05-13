import { memo, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'

function FAQSection({
  accent = 'blue',
  gradientFrom = 'from-blue-500',
  gradientTo = 'to-cyan-400',
  bgColor = 'bg-gray-50',
  faqs = [],
  isNGO = false,
}) {
  const [openIndex, setOpenIndex] = useState(null)

  const defaultFAQs = faqs.length ? faqs : isNGO ? [
    { q: 'How can I support your NGO?', a: 'You can support us through donations, volunteering, or spreading awareness about our programs.' },
    { q: 'Where does the donation money go?', a: 'All donations are used directly for program activities, beneficiary support, and operational costs. We publish annual reports.' },
    { q: 'Can I volunteer with your organisation?', a: 'Absolutely! We welcome volunteers with various skill sets. Contact us to learn about current opportunities.' },
    { q: 'Are donations tax-deductible?', a: 'We are registered under Section 80G. Donations may be eligible for tax exemption as per applicable laws.' },
    { q: 'How do I know my donation is making an impact?', a: 'We send regular impact reports to our donors and publish updates on our programs and beneficiaries.' },
  ] : [
    { q: 'How do I book an appointment?', a: 'You can book via our WhatsApp link, phone, or the contact form on this page. We typically confirm within 1 hour.' },
    { q: 'What are your consultation charges?', a: 'Consultation fees vary by service. Please contact us directly for current pricing. We believe in transparent pricing.' },
    { q: 'Do you offer home visits?', a: 'Selected services include home visits. Please call us to check availability for your area.' },
    { q: 'Are your doctors qualified and registered?', a: 'Yes, all our practitioners are fully qualified, registered, and experienced in their respective specialties.' },
    { q: 'What insurance plans do you accept?', a: 'We work with major insurance providers. Contact us with your insurance details and we will confirm coverage.' },
  ]

  const grad = `bg-gradient-to-br ${gradientFrom} ${gradientTo}`

  return (
    <section id="faq" className={`py-16 sm:py-24 ${bgColor} section-wave`}>
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.45 }}
          className="text-center mb-14"
        >
          <span className={`inline-block text-xs font-bold uppercase tracking-[0.18em] text-gradient ${grad} mb-3`}>
            Got Questions?
          </span>
          <h2
            className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight"
            style={{ fontFamily: 'var(--font-heading)' }}
          >
            Frequently Asked Questions
          </h2>
        </motion.div>

        <div className="space-y-3">
          {defaultFAQs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.38, delay: i * 0.05 }}
              className="glass-card rounded-2xl overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex items-center justify-between px-6 py-5 text-left hover:bg-white/30 transition-colors"
              >
                <span
                  className="font-semibold text-gray-900 pr-4 text-sm sm:text-base leading-snug"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  {faq.q}
                </span>
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-gray-100/80 flex items-center justify-center">
                  {openIndex === i
                    ? <Minus size={14} className="text-gray-500" />
                    : <Plus size={14} className="text-gray-500" />}
                </span>
              </button>

              <AnimatePresence initial={false}>
                {openIndex === i && (
                  <motion.div
                    key="content"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.22, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5 text-gray-500 text-sm leading-relaxed border-t border-white/30 pt-3">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default memo(FAQSection)
