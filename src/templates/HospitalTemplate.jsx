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
import { Heart, Brain, Bone, Eye, Baby, Stethoscope } from 'lucide-react'

export default function HospitalTemplate({ data }) {
  const theme = {
    accent: 'navy',
    gradientFrom: 'from-blue-800',
    gradientTo: 'to-teal-600',
    bgFrom: 'from-blue-50',
    bgMid: 'via-white',
    bgTo: 'to-teal-50',
    whyBgFrom: 'from-blue-900',
    whyBgTo: 'to-teal-700',
  }

  const serviceIcons = [Heart, Brain, Bone, Eye, Baby, Stethoscope]

  const whyReasons = [
    { title: 'NABH Accredited', desc: 'Nationally accredited hospital meeting the highest quality standards in patient care.' },
    { title: '24/7 Emergency', desc: 'Round-the-clock emergency services with fully equipped trauma care.' },
    { title: 'Expert Specialists', desc: '100+ specialist doctors across 20+ medical departments.' },
    { title: 'Advanced ICU', desc: 'State-of-the-art ICU with continuous monitoring and expert care.' },
  ]

  const faqs = [
    { q: 'Does the hospital have 24/7 emergency services?', a: 'Yes, our Emergency Department is operational 24 hours a day, 7 days a week with a fully equipped trauma team.' },
    { q: 'How do I book an outpatient appointment?', a: 'You can book via our helpline, WhatsApp, or walk in. We also offer online appointment booking for your convenience.' },
    { q: 'What specialties are available?', a: 'We offer Cardiology, Neurology, Orthopaedics, Paediatrics, Oncology, Nephrology, and 15+ other specialties.' },
    { q: 'Is the hospital empanelled with insurance companies?', a: 'Yes, we are empanelled with all major insurance providers including cashless treatment facilities.' },
    { q: 'Do you have ICU and critical care?', a: 'Yes, we have Level 3 ICU with advanced ventilators, monitors, and round-the-clock intensivists.' },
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
          { value: '100K+', label: 'Patients Served' },
          { value: '100+', label: 'Specialists' },
          { value: '24/7', label: 'Emergency' },
        ]}
        trustBadges={['NABH Accredited', '20+ Specialties', '24/7 Emergency Care']}
      />
      <ServicesSection
        data={data}
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        icons={serviceIcons}
        sectionTitle="Medical Specialties"
        sectionSubtitle="Comprehensive multi-specialty hospital care under one roof"
      />
      <AboutSection
        data={data}
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgColor="bg-blue-50/40"
        title="About Our Hospital"
        highlights={[
          { icon: Heart, label: 'Patients Served', value: '100K+' },
          { icon: Stethoscope, label: 'Specialists', value: '100+' },
          { icon: Brain, label: 'Specialties', value: '20+' },
        ]}
      />
      <WhyChooseUs
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgFrom={theme.whyBgFrom}
        bgTo={theme.whyBgTo}
        reasons={whyReasons}
        title="Excellence in Every Department"
        subtitle="Compassionate, world-class healthcare for every patient."
        stats={[
          { value: '98%', label: 'Patient Satisfaction' },
          { value: '100K+', label: 'Patients Served' },
          { value: '20+', label: 'Years of Trust' },
          { value: '100+', label: 'Specialist Doctors' },
        ]}
      />
      <TestimonialsSection
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgColor="bg-white"
        testimonials={[
          { name: 'Jayesh P.', role: 'Patient', text: 'Had a complex cardiac procedure here. The surgical team was outstanding and recovery was smooth.' },
          { name: 'Sarala M.', role: 'Patient\'s Family', text: 'Our father received excellent care in the ICU. The staff\'s dedication was remarkable.' },
          { name: 'Kishore V.', role: 'Patient', text: 'Knee replacement surgery was a huge success. Back to my normal life in 3 months.' },
          { name: 'Uma S.', role: 'Patient', text: 'Best neurology department I have experienced. Very thorough and caring doctors.' },
          { name: 'Naresh K.', role: 'Patient', text: 'Emergency handled very efficiently. The trauma team is excellent.' },
          { name: 'Radha T.', role: 'Patient', text: 'Maternity care was exceptional. Felt safe and well-looked after throughout.' },
        ]}
      />
      <FAQSection
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgColor="bg-blue-50/30"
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
