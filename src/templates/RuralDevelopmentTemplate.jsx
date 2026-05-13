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
import { Home, Leaf, Droplets, Users, BookOpen, Tractor } from 'lucide-react'

export default function RuralDevelopmentTemplate({ data }) {
  const theme = {
    accent: 'brown',
    gradientFrom: 'from-amber-700',
    gradientTo: 'to-orange-500',
    bgFrom: 'from-amber-50',
    bgMid: 'via-orange-50',
    bgTo: 'to-yellow-50',
    whyBgFrom: 'from-amber-800',
    whyBgTo: 'to-orange-700',
  }

  const serviceIcons = [Home, Leaf, Droplets, Users, BookOpen, Tractor]

  const whyReasons = [
    { title: 'Village-Level Presence', desc: 'Our team lives and works in the communities we serve for authentic, lasting change.' },
    { title: 'Integrated Approach', desc: 'Combining livelihoods, health, education, and infrastructure for holistic development.' },
    { title: 'Government Convergence', desc: 'Leveraging government schemes to maximise impact and sustainability.' },
    { title: 'Community Ownership', desc: 'Programs designed by communities for communities, ensuring long-term adoption.' },
  ]

  const faqs = [
    { q: 'Which regions do you work in?', a: 'We work in tribal and remote rural areas across multiple states, focusing on the most underserved communities.' },
    { q: 'What development programs do you run?', a: 'Programs include livelihood development, sanitation, water access, natural farming, women\'s SHGs, and digital literacy.' },
    { q: 'How do you ensure sustainability of projects?', a: 'We build local capacity and hand over management to community institutions, ensuring projects continue independently.' },
    { q: 'Can I donate in kind (goods, materials)?', a: 'Yes, we accept books, equipment, seeds, and other relevant in-kind donations. Contact us for current needs.' },
    { q: 'How are village beneficiaries selected?', a: 'We use participatory rural appraisals to identify the most marginalised households within each village.' },
  ]

  const ngoName = data?.clinic_name || data?.org_name || 'Gram Vikas Foundation'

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
          { value: '500+', label: 'Villages Served' },
          { value: '50K+', label: 'Families Impacted' },
          { value: '20 Yrs', label: 'Impact' },
        ]}
        trustBadges={['80G Registered', 'NITI Aayog Empanelled', 'Impact Audited']}
      />
      <ServicesSection
        data={data}
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        icons={serviceIcons}
        sectionTitle="Development Programs"
        sectionSubtitle="Building prosperous, self-reliant rural communities from the ground up"
      />
      <AboutSection
        data={data}
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgColor="bg-amber-50/40"
        title={`About ${ngoName}`}
        isNGO
        highlights={[
          { icon: Home, label: 'Villages Served', value: '500+' },
          { icon: Users, label: 'Families Impacted', value: '50K+' },
          { icon: Leaf, label: 'Years Active', value: '20+' },
        ]}
      />
      <WhyChooseUs
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgFrom={theme.whyBgFrom}
        bgTo={theme.whyBgTo}
        reasons={whyReasons}
        title="Rooted in Community"
        subtitle="Empowering villages to build their own prosperous futures."
        isNGO
        stats={[
          { value: '500+', label: 'Villages Served' },
          { value: '50K+', label: 'Families Impacted' },
          { value: '20+', label: 'Years Active' },
          { value: '95%', label: 'Program Sustainability' },
        ]}
      />
      <TestimonialsSection
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgColor="bg-white"
        isNGO
        testimonials={[
          { name: 'Ramkishan P.', role: 'Farmer Beneficiary', text: 'Natural farming training doubled my income while reducing costs. Life has changed completely.' },
          { name: 'Sita Bai', role: 'SHG Member', text: 'Our women\'s group started a business with their support. We are financially independent now.' },
          { name: 'Govind R.', role: 'Village Sarpanch', text: 'The water conservation project brought water to our drought-prone village year-round.' },
          { name: 'Manisha K.', role: 'Donor', text: 'Village-level accountability and community participation makes this NGO stand out.' },
          { name: 'Dr. Anil V.', role: 'Partner Organisation', text: 'Their deep community relationships make collaboration highly effective.' },
          { name: 'Bhuri Bai', role: 'Beneficiary', text: 'My children now go to school and we have clean drinking water. This organisation made it happen.' },
        ]}
      />
      <FAQSection
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgColor="bg-amber-50/30"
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
