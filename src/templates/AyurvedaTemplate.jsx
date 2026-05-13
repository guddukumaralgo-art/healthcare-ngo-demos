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
import { Leaf, Sun, Droplets, Wind, Flower2, Sparkles } from 'lucide-react'

export default function AyurvedaTemplate({ data }) {
  const theme = {
    accent: 'green',
    gradientFrom: 'from-green-600',
    gradientTo: 'to-amber-500',
    bgFrom: 'from-green-50',
    bgMid: 'via-amber-50',
    bgTo: 'to-yellow-50',
    whyBgFrom: 'from-green-700',
    whyBgTo: 'to-amber-600',
  }

  const serviceIcons = [Leaf, Sun, Droplets, Wind, Flower2, Sparkles]

  const whyReasons = [
    { title: 'Authentic Ayurveda', desc: 'Classical Ayurvedic treatments following traditional Shastra texts.' },
    { title: 'Pure Herbal Medicines', desc: 'Medicines prepared using authentic herbs and classical methods.' },
    { title: 'Experienced Vaidyas', desc: 'BAMS/MD qualified Ayurveda physicians with years of clinical practice.' },
    { title: 'Panchakarma Centre', desc: 'Fully equipped Panchakarma facility for deep body detoxification.' },
  ]

  const faqs = [
    { q: 'What is Panchakarma?', a: 'Panchakarma is a classical Ayurvedic detoxification and rejuvenation therapy consisting of five primary procedures to cleanse the body.' },
    { q: 'Are Ayurvedic medicines safe?', a: 'When prescribed by a qualified Ayurvedic physician, the medicines are safe and have minimal side effects compared to allopathic drugs.' },
    { q: 'Can Ayurveda treat chronic diseases?', a: 'Ayurveda is highly effective for chronic conditions like arthritis, digestive issues, skin disorders, and stress-related ailments.' },
    { q: 'How long does a Panchakarma programme take?', a: 'A complete Panchakarma programme typically takes 7-21 days, depending on your health condition and treatment goals.' },
    { q: 'Do you offer online consultations?', a: 'Yes, we offer online Ayurvedic consultations for initial assessments and follow-up appointments.' },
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
          { value: '7K+', label: 'Healed Patients' },
          { value: '25 Yrs', label: 'Practice' },
          { value: '100%', label: 'Natural' },
        ]}
        trustBadges={['BAMS/MD Certified', 'Classical Panchakarma', 'Pure Herbal Medicines']}
      />
      <ServicesSection
        data={data}
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        icons={serviceIcons}
        sectionTitle="Ayurvedic Treatments"
        sectionSubtitle="Ancient wisdom, modern healing — pure and natural"
      />
      <AboutSection
        data={data}
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgColor="bg-green-50/40"
        title="About Our Ayurveda Centre"
        highlights={[
          { icon: Leaf, label: 'Healed Patients', value: '7K+' },
          { icon: Sun, label: 'Years Practice', value: '25+' },
          { icon: Flower2, label: 'Treatments', value: '50+' },
        ]}
      />
      <WhyChooseUs
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgFrom={theme.whyBgFrom}
        bgTo={theme.whyBgTo}
        reasons={whyReasons}
        title="The Ayurveda Healing Difference"
        subtitle="Rooted in tradition, guided by experience, proven by results."
        stats={[
          { value: '95%', label: 'Patient Satisfaction' },
          { value: '7K+', label: 'Patients Healed' },
          { value: '25+', label: 'Years of Practice' },
          { value: '50+', label: 'Classical Treatments' },
        ]}
      />
      <TestimonialsSection
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgColor="bg-white"
        testimonials={[
          { name: 'Kamala D.', role: 'Patient', text: 'After 10 years of arthritis pain, Panchakarma gave me a new life. Simply miraculous.' },
          { name: 'Srinivas R.', role: 'Patient', text: 'Digestive issues completely resolved in 3 months with Ayurvedic treatment. Amazing!' },
          { name: 'Padma V.', role: 'Patient', text: 'The Shirodhara treatment for my stress and insomnia was incredibly effective.' },
          { name: 'Gopal N.', role: 'Patient', text: 'Pure Ayurvedic medicines with no side effects. My skin condition has cleared beautifully.' },
          { name: 'Savitha K.', role: 'Patient', text: 'Complete Panchakarma detox was life-changing. Feel 10 years younger!' },
          { name: 'Ramu B.', role: 'Patient', text: 'Traditional treatments done authentically with pure ingredients. Highly trustworthy.' },
        ]}
      />
      <FAQSection
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgColor="bg-green-50/30"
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
