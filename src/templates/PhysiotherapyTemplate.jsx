import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import ServicesSection from '../components/ServicesSection'
import AboutSection from '../components/AboutSection'
import WhyChooseUs from '../components/WhyChooseUs'
import TestimonialsSection from '../components/TestimonialsSection'
import FAQSection from '../components/FAQSection'
import ContactSection from '../components/ContactSection'
import Footer from '../components/Footer'
import FloatingCTA from '../components/FloatingCTA'
import { Activity, Zap, Heart, Dumbbell, Move, TrendingUp } from 'lucide-react'

export default function PhysiotherapyTemplate({ data }) {
  const theme = {
    accent: 'emerald',
    gradientFrom: 'from-emerald-500',
    gradientTo: 'to-teal-400',
    bgFrom: 'from-emerald-50',
    bgMid: 'via-white',
    bgTo: 'to-teal-50',
    whyBgFrom: 'from-emerald-600',
    whyBgTo: 'to-teal-600',
  }

  const serviceIcons = [Activity, Zap, Heart, Dumbbell, Move, TrendingUp]

  const whyReasons = [
    { title: 'Evidence-Based Care', desc: 'All treatments follow the latest clinical evidence and best practices.' },
    { title: 'Expert Physiotherapists', desc: 'BPT/MPT qualified therapists with specialised training.' },
    { title: 'Modern Equipment', desc: 'Ultrasound, TENS, IFT and advanced rehabilitation equipment.' },
    { title: 'Personalised Recovery', desc: 'Custom rehabilitation plans tailored to your condition and goals.' },
  ]

  const faqs = [
    { q: 'What conditions do you treat?', a: 'We treat back pain, sports injuries, post-surgery rehab, stroke recovery, neck pain, knee problems, and more.' },
    { q: 'How many sessions will I need?', a: 'This depends on your condition. Acute issues may resolve in 4-6 sessions; chronic conditions may require longer programmes.' },
    { q: 'Do I need a doctor\'s referral?', a: 'No referral is needed. You can directly book a physiotherapy assessment with us.' },
    { q: 'What happens at the first appointment?', a: 'We conduct a thorough assessment of your condition, discuss your goals, and create a personalised treatment plan.' },
    { q: 'Can physiotherapy help with chronic pain?', a: 'Yes, physiotherapy is highly effective for managing chronic pain through targeted exercise and manual therapy.' },
  ]

  return (
    <div className="min-h-screen font-sans antialiased">
      <Navbar data={data} accent={theme.accent} />
      <Hero
        data={data}
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgFrom={theme.bgFrom}
        bgMid={theme.bgMid}
        bgTo={theme.bgTo}
        stats={[
          { value: '6K+', label: 'Recoveries' },
          { value: '18 Yrs', label: 'Experience' },
          { value: '98%', label: 'Success Rate' },
        ]}
        trustBadges={['BPT/MPT Certified', 'Advanced Modalities', 'Home Visits Available']}
      />
      <ServicesSection
        data={data}
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        icons={serviceIcons}
        sectionTitle="Physiotherapy Services"
        sectionSubtitle="Restoring movement, relieving pain, rebuilding strength"
      />
      <AboutSection
        data={data}
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgColor="bg-emerald-50/40"
        title="About Our Practice"
        highlights={[
          { icon: Activity, label: 'Recoveries', value: '6K+' },
          { icon: TrendingUp, label: 'Success Rate', value: '98%' },
          { icon: Heart, label: 'Years Practice', value: '18+' },
        ]}
      />
      <WhyChooseUs
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgFrom={theme.whyBgFrom}
        bgTo={theme.whyBgTo}
        reasons={whyReasons}
        title="Your Recovery, Our Mission"
        subtitle="Science-backed physiotherapy for faster, lasting recovery."
      />
      <TestimonialsSection
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgColor="bg-white"
        testimonials={[
          { name: 'Suresh K.', role: 'Patient', text: 'After my knee surgery, I regained full mobility in just 8 weeks. Outstanding physiotherapy programme.' },
          { name: 'Lakshmi R.', role: 'Patient', text: 'Chronic back pain that plagued me for years is now completely manageable. Thank you!' },
          { name: 'Anil V.', role: 'Patient', text: 'Sports injury recovery was faster than expected. The team is professional and encouraging.' },
          { name: 'Meena J.', role: 'Patient', text: 'Post-stroke rehabilitation here has been life-changing. Amazing therapists.' },
          { name: 'Rajesh N.', role: 'Patient', text: 'Shoulder pain resolved in 4 sessions. Very targeted and effective treatment.' },
          { name: 'Geetha S.', role: 'Patient', text: 'Best physiotherapy clinic. Modern equipment and very experienced staff.' },
        ]}
      />
      <FAQSection
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgColor="bg-emerald-50/30"
        faqs={faqs}
      />
      <ContactSection
        data={data}
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgColor="bg-white"
      />
      <Footer
        data={data}
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
      />
      <FloatingCTA data={data} accent={theme.accent} />
    </div>
  )
}
