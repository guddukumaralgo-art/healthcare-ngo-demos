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
import { Leaf, Sun, Droplets, Wind, TreePine, Globe } from 'lucide-react'

export default function EnvironmentTemplate({ data }) {
  const theme = {
    accent: 'green',
    gradientFrom: 'from-green-600',
    gradientTo: 'to-teal-500',
    bgFrom: 'from-green-50',
    bgMid: 'via-white',
    bgTo: 'to-teal-50',
    whyBgFrom: 'from-green-700',
    whyBgTo: 'to-teal-600',
  }

  const serviceIcons = [Leaf, Sun, Droplets, Wind, TreePine, Globe]

  const whyReasons = [
    { title: 'Science-Based Action', desc: 'All programs designed around the latest environmental research and data.' },
    { title: 'Community Participation', desc: 'Local communities are partners in every environmental initiative.' },
    { title: 'Measurable Impact', desc: 'Trees planted, waste removed, and CO₂ offset tracked and reported.' },
    { title: 'Policy Advocacy', desc: 'Working with governments for systemic, large-scale environmental change.' },
  ]

  const faqs = [
    { q: 'What environmental issues do you focus on?', a: 'We focus on deforestation, water conservation, plastic pollution, climate change, and biodiversity protection.' },
    { q: 'How do you measure your environmental impact?', a: 'We track trees planted, waste collected, water bodies restored, and CO₂ offset with independent third-party verification.' },
    { q: 'Can schools and colleges partner with you?', a: 'Yes! We actively partner with educational institutions for awareness programs, plantation drives, and research collaboration.' },
    { q: 'How can I volunteer?', a: 'Join our plantation drives, cleanup campaigns, or awareness programs. Sign up on our website or contact us directly.' },
    { q: 'Are corporate partnerships available?', a: 'Yes, we offer CSR partnerships for tree plantation, carbon offset certificates, and employee engagement programs.' },
  ]

  const ngoName = data?.clinic_name || data?.org_name || 'Green Earth Initiative'

  return (
    <div className="min-h-screen font-sans antialiased">
      <Navbar data={data} accent={theme.accent} isNGO />
      <Hero
        data={data}
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgFrom={theme.bgFrom}
        bgMid={theme.bgMid}
        bgTo={theme.bgTo}
        isNGO
        stats={[
          { value: '100K+', label: 'Trees Planted' },
          { value: '500T', label: 'Waste Removed' },
          { value: '8 Yrs', label: 'Impact' },
        ]}
        trustBadges={['UN SDG Partner', 'ISO 14001 Aligned', 'Impact Verified']}
      />
      <ServicesSection
        data={data}
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        icons={serviceIcons}
        sectionTitle="Environmental Programs"
        sectionSubtitle="Protecting and restoring our planet for future generations"
      />
      <AboutSection
        data={data}
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgColor="bg-green-50/40"
        title={`About ${ngoName}`}
        isNGO
        highlights={[
          { icon: TreePine, label: 'Trees Planted', value: '100K+' },
          { icon: Droplets, label: 'Water Bodies Restored', value: '25+' },
          { icon: Globe, label: 'Years Active', value: '8+' },
        ]}
      />
      <WhyChooseUs
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgFrom={theme.whyBgFrom}
        bgTo={theme.whyBgTo}
        reasons={whyReasons}
        title="For a Greener Tomorrow"
        subtitle="Every action today shapes the planet our children inherit."
        isNGO
        stats={[
          { value: '100K+', label: 'Trees Planted' },
          { value: '500T+', label: 'Waste Removed' },
          { value: '8+', label: 'Years Active' },
          { value: '50K+', label: 'Community Members' },
        ]}
      />
      <TestimonialsSection
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgColor="bg-white"
        isNGO
        testimonials={[
          { name: 'Vikram S.', role: 'Volunteer', text: 'Planting trees with this organisation was deeply fulfilling. Excellent coordination and impact.' },
          { name: 'Nandita R.', role: 'Corporate Partner', text: 'Our CSR plantation drive was perfectly managed. Beautiful documentation of the impact.' },
          { name: 'Arjun V.', role: 'Donor', text: 'Transparent reporting and visible environmental change. Proud to support this cause.' },
          { name: 'Kavitha N.', role: 'Teacher', text: 'Their school programs inspired my students to become active environmental citizens.' },
          { name: 'Suresh P.', role: 'Farmer', text: 'Water conservation work in our village has dramatically improved our agricultural yield.' },
          { name: 'Deepa M.', role: 'Community Member', text: 'Our lake was dying. This organisation helped us restore it. The change is incredible.' },
        ]}
      />
      <FAQSection
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgColor="bg-green-50/30"
        faqs={faqs}
        isNGO
      />
      <ContactSection
        data={data}
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgColor="bg-white"
        isNGO
      />
      <Footer
        data={data}
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        isNGO
      />
      <FloatingCTA data={data} accent={theme.accent} isNGO />
    </div>
  )
}
