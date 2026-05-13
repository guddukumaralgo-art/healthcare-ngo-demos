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
import { BookOpen, GraduationCap, Monitor, Award, Users, Lightbulb } from 'lucide-react'

export default function EducationNGOTemplate({ data }) {
  const theme = {
    accent: 'blue',
    gradientFrom: 'from-blue-600',
    gradientTo: 'to-orange-400',
    bgFrom: 'from-blue-50',
    bgMid: 'via-white',
    bgTo: 'to-orange-50',
    whyBgFrom: 'from-blue-700',
    whyBgTo: 'to-indigo-700',
  }

  const serviceIcons = [BookOpen, GraduationCap, Monitor, Award, Users, Lightbulb]

  const whyReasons = [
    { title: 'Community Rooted', desc: 'We work directly within communities for grassroots, lasting change.' },
    { title: 'Transparent Impact', desc: 'Regular reporting and audited accounts ensure accountability.' },
    { title: 'Holistic Approach', desc: 'Education combined with nutrition, health, and life skills.' },
    { title: 'Proven Track Record', desc: '15+ years of demonstrated educational impact in underserved areas.' },
  ]

  const faqs = [
    { q: 'How do you select beneficiaries?', a: 'We work with local communities to identify the most vulnerable children who lack access to quality education.' },
    { q: 'Where do donations go?', a: 'Donations directly fund schools, teacher training, scholarships, and learning materials. We publish detailed annual reports.' },
    { q: 'Can I volunteer?', a: 'Yes! We welcome teachers, trainers, digital experts, and general volunteers. Contact us to learn about current opportunities.' },
    { q: 'Are donations tax-deductible?', a: 'We are registered and eligible for 80G tax exemption. A certificate is provided for all donations.' },
    { q: 'How do you measure impact?', a: 'We track school enrollment, attendance, learning outcomes, and long-term beneficiary progress annually.' },
  ]

  const ngoName = data?.clinic_name || data?.org_name || 'Hope Education Foundation'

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
          { value: '5K+', label: 'Children Educated' },
          { value: '50+', label: 'Schools' },
          { value: '15 Yrs', label: 'Impact' },
        ]}
        trustBadges={['80G Registered', 'FCRA Compliant', 'Annual Reports Published']}
      />
      <ServicesSection
        data={data}
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        icons={serviceIcons}
        sectionTitle="Our Programs"
        sectionSubtitle="Comprehensive education initiatives building brighter futures"
      />
      <AboutSection
        data={data}
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgColor="bg-blue-50/40"
        title={`About ${ngoName}`}
        isNGO
        highlights={[
          { icon: GraduationCap, label: 'Children Educated', value: '5K+' },
          { icon: BookOpen, label: 'Schools Supported', value: '50+' },
          { icon: Award, label: 'Years Active', value: '15+' },
        ]}
      />
      <WhyChooseUs
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgFrom={theme.whyBgFrom}
        bgTo={theme.whyBgTo}
        reasons={whyReasons}
        title="Our Impact & Approach"
        subtitle="Education is the most powerful tool to change the world."
        isNGO
        stats={[
          { value: '5K+', label: 'Children Educated' },
          { value: '50+', label: 'Schools Supported' },
          { value: '15+', label: 'Years of Impact' },
          { value: '98%', label: 'Program Success Rate' },
        ]}
      />
      <TestimonialsSection
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgColor="bg-white"
        isNGO
        testimonials={[
          { name: 'Ravi Kumar', role: 'Beneficiary', text: 'The scholarship changed my life. I am now studying engineering, something I never dreamed possible.' },
          { name: 'Sunita Devi', role: 'Parent', text: 'My daughter can now read and write. The teachers here are so dedicated and caring.' },
          { name: 'Anil Sharma', role: 'Donor', text: 'Transparent use of funds and regular updates. Happy to be a long-term supporter.' },
          { name: 'Meera Rao', role: 'Volunteer', text: 'Volunteering here was deeply fulfilling. The organisation is well-run and impactful.' },
          { name: 'Rajesh Patel', role: 'Corporate Partner', text: 'Our CSR partnership with this NGO has been very effective and well-documented.' },
          { name: 'Kamala Ben', role: 'Community Leader', text: 'They have transformed our village through education. A truly committed organisation.' },
        ]}
      />
      <FAQSection
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgColor="bg-blue-50/30"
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
