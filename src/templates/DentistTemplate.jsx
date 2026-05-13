import { Suspense } from 'react'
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
import { Smile, Sparkles, Shield, Zap, AlignCenter, Star } from 'lucide-react'

export default function DentistTemplate({ data }) {
  const theme = {
    accent: 'cyan',
    gradientFrom: 'from-cyan-500',
    gradientTo: 'to-blue-500',
    bgFrom: 'from-cyan-50',
    bgMid: 'via-white',
    bgTo: 'to-blue-50',
    whyBgFrom: 'from-cyan-600',
    whyBgTo: 'to-blue-600',
  }

  const heroStats = [
    { value: '10K+', label: 'Smiles Restored' },
    { value: '20 Yrs', label: 'Experience' },
    { value: '4.9★', label: 'Rating' },
  ]

  const heroTrustBadges = [
    'BDS / MDS Certified',
    'Digital X-Ray',
    'Pain-Free Treatment',
  ]

  const serviceIcons = [Smile, Sparkles, Shield, Zap, AlignCenter, Star]

  const whyReasons = [
    { title: 'Pain-Free Dentistry', desc: 'Advanced anaesthesia and gentle techniques for a comfortable experience.' },
    { title: 'Digital Imaging', desc: 'State-of-the-art digital X-rays for precise diagnosis with minimal radiation.' },
    { title: 'Cosmetic Expertise', desc: 'Transform your smile with veneers, whitening, and composite bonding.' },
    { title: 'Family Friendly', desc: 'Welcoming environment suitable for patients of all ages.' },
  ]

  const faqs = [
    { q: 'Is teeth whitening safe?', a: 'Professional teeth whitening done by a dentist is completely safe. We use clinically tested products in controlled amounts.' },
    { q: 'How often should I visit the dentist?', a: 'We recommend a check-up and cleaning every 6 months to maintain optimal oral health and catch issues early.' },
    { q: 'Do you treat dental anxiety?', a: 'Yes! We specialise in comfortable, stress-free dentistry with gentle techniques and patient education.' },
    { q: 'What is a dental implant?', a: 'A dental implant is a titanium post placed in the jaw that acts as an artificial root for a replacement tooth.' },
    { q: 'How long does Invisalign take?', a: 'Treatment time varies, but most Invisalign cases are completed within 6-18 months depending on complexity.' },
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
        stats={heroStats}
        trustBadges={heroTrustBadges}
      />
      <ServicesSection
        data={data}
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        icons={serviceIcons}
        sectionTitle="Dental Services"
        sectionSubtitle="Comprehensive smile care from prevention to transformation"
      />
      <AboutSection
        data={data}
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgColor="bg-cyan-50/50"
        title="About Our Dental Practice"
        highlights={[
          { icon: Smile, label: 'Smiles Restored', value: '10K+' },
          { icon: Shield, label: 'Years Practice', value: '20+' },
          { icon: Star, label: 'Patient Rating', value: '4.9' },
        ]}
      />
      <WhyChooseUs
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgFrom={theme.whyBgFrom}
        bgTo={theme.whyBgTo}
        reasons={whyReasons}
        title="Why Patients Choose Us"
        subtitle="Modern dentistry with a warm, personal touch."
      />
      <TestimonialsSection
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgColor="bg-white"
        testimonials={[
          { name: 'Deepa R.', role: 'Patient', text: 'My teeth whitening treatment was amazing! The results are fantastic and the process was completely pain-free.' },
          { name: 'Arjun M.', role: 'Patient', text: 'Finally got my dental implants done here. Excellent work and the team was so supportive throughout.' },
          { name: 'Sunita K.', role: 'Patient', text: 'Braces treatment completed successfully. Very happy with my new smile!' },
          { name: 'Ravi P.', role: 'Patient', text: 'Best dental experience ever. No pain, very professional, and affordable.' },
          { name: 'Kavya N.', role: 'Patient', text: 'Took my kids here — they loved it! Child-friendly and thorough.' },
          { name: 'Mohan L.', role: 'Patient', text: 'Root canal treatment was smooth and painless. Highly recommend this clinic.' },
        ]}
      />
      <FAQSection
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgColor="bg-cyan-50/30"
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
