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
import { Sparkles, Droplets, Sun, Shield, Leaf, Star } from 'lucide-react'

export default function DermatologistTemplate({ data }) {
  const theme = {
    accent: 'rose',
    gradientFrom: 'from-rose-500',
    gradientTo: 'to-pink-400',
    bgFrom: 'from-rose-50',
    bgMid: 'via-white',
    bgTo: 'to-pink-50',
    whyBgFrom: 'from-rose-500',
    whyBgTo: 'to-pink-500',
  }

  const serviceIcons = [Sparkles, Droplets, Sun, Shield, Leaf, Star]

  const whyReasons = [
    { title: 'Advanced Laser Tech', desc: 'Latest laser equipment for precise, effective skin treatments.' },
    { title: 'Certified Dermatologists', desc: 'MD-qualified dermatologists with specialised skin expertise.' },
    { title: 'Customised Protocols', desc: 'Personalised treatment plans based on your unique skin type.' },
    { title: 'Holistic Skincare', desc: 'We treat the root cause, not just symptoms, for lasting results.' },
  ]

  const faqs = [
    { q: 'What skin conditions do you treat?', a: 'We treat acne, pigmentation, psoriasis, eczema, hair fall, and cosmetic concerns including anti-ageing treatments.' },
    { q: 'Is laser hair removal permanent?', a: 'Laser hair removal significantly reduces hair growth. Multiple sessions are needed for best results.' },
    { q: 'How long does a chemical peel take?', a: 'The procedure takes 30-60 minutes. You may experience mild peeling for 3-7 days post-treatment.' },
    { q: 'Are your treatments safe for sensitive skin?', a: 'Yes. We conduct a thorough skin assessment before any procedure and customise treatments accordingly.' },
    { q: 'How many sessions are needed for acne treatment?', a: 'Typically 4-6 sessions for visible improvement, with a maintenance plan afterwards.' },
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
          { value: '8K+', label: 'Glowing Clients' },
          { value: '12 Yrs', label: 'Experience' },
          { value: '4.9★', label: 'Rating' },
        ]}
        trustBadges={['MD Dermatologist', 'Laser Certified', 'FDA-Approved Products']}
      />
      <ServicesSection
        data={data}
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        icons={serviceIcons}
        sectionTitle="Skin & Hair Services"
        sectionSubtitle="Luxury dermatology treatments for radiant, healthy skin"
      />
      <AboutSection
        data={data}
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgColor="bg-rose-50/40"
        title="Meet Your Dermatologist"
        highlights={[
          { icon: Star, label: 'Happy Clients', value: '8K+' },
          { icon: Shield, label: 'Years Practice', value: '12+' },
          { icon: Sparkles, label: 'Treatments', value: '20+' },
        ]}
      />
      <WhyChooseUs
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgFrom={theme.whyBgFrom}
        bgTo={theme.whyBgTo}
        reasons={whyReasons}
        title="The Luxury Skin Clinic Difference"
        subtitle="Where science meets beauty for transformative skin results."
      />
      <TestimonialsSection
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgColor="bg-white"
        testimonials={[
          { name: 'Nisha A.', role: 'Patient', text: 'My acne scars have completely faded after 6 sessions. I feel so confident now!' },
          { name: 'Pooja S.', role: 'Patient', text: 'The laser hair removal was painless and very effective. Very satisfied with the results.' },
          { name: 'Rekha V.', role: 'Patient', text: 'Chemical peel treatment gave me the glow I have always wanted. Highly recommended.' },
          { name: 'Divya M.', role: 'Patient', text: 'Wonderful clinic with very professional staff. My skin has never looked better.' },
          { name: 'Shreya P.', role: 'Patient', text: 'Anti-ageing treatment results are remarkable. The doctor is very knowledgeable.' },
          { name: 'Ananya K.', role: 'Patient', text: 'Best dermatology clinic in the city. Clean, modern, and results-driven.' },
        ]}
      />
      <FAQSection
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgColor="bg-rose-50/30"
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
