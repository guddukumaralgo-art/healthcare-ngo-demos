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
import { Heart, Star, Shield, Users, Briefcase, Award } from 'lucide-react'

export default function WomenEmpowermentTemplate({ data }) {
  const theme = {
    accent: 'purple',
    gradientFrom: 'from-purple-600',
    gradientTo: 'to-pink-500',
    bgFrom: 'from-purple-50',
    bgMid: 'via-white',
    bgTo: 'to-pink-50',
    whyBgFrom: 'from-purple-700',
    whyBgTo: 'to-pink-600',
  }

  const serviceIcons = [Heart, Star, Shield, Users, Briefcase, Award]

  const whyReasons = [
    { title: 'Survivor-Led', desc: 'Programs designed by and for women who understand the challenges first-hand.' },
    { title: 'Holistic Support', desc: 'Legal, financial, mental health, and skill development — complete support.' },
    { title: 'Safe Spaces', desc: 'Creating secure environments for women to heal, grow, and lead.' },
    { title: 'Measurable Outcomes', desc: 'Tracking employment, income increase, and social participation metrics.' },
  ]

  const faqs = [
    { q: 'Who can access your programs?', a: 'Our programs are open to all women, with priority given to those from marginalised communities and survivors of gender-based violence.' },
    { q: 'Are your services confidential?', a: 'Absolute confidentiality is maintained. The safety and privacy of our beneficiaries is our highest priority.' },
    { q: 'How can I support your cause?', a: 'You can donate, volunteer, partner with us for training programs, or advocate for our cause through your network.' },
    { q: 'Do you provide legal assistance?', a: 'Yes, we have empanelled lawyers who provide free legal aid to women in need.' },
    { q: 'What skill training programs do you offer?', a: 'We offer vocational training, digital literacy, entrepreneurship workshops, and financial management programs.' },
  ]

  const ngoName = data?.clinic_name || data?.org_name || 'Shakti Women Empowerment'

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
          { value: '3K+', label: 'Women Empowered' },
          { value: '12 Yrs', label: 'Impact' },
          { value: '85%', label: 'Employment Rate' },
        ]}
        trustBadges={['80G Registered', 'UN SDG Aligned', 'Impact Audited']}
      />
      <ServicesSection
        data={data}
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        icons={serviceIcons}
        sectionTitle="Our Programs"
        sectionSubtitle="Comprehensive support for women's dignity, safety, and growth"
      />
      <AboutSection
        data={data}
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgColor="bg-purple-50/40"
        title={`About ${ngoName}`}
        isNGO
        highlights={[
          { icon: Users, label: 'Women Empowered', value: '3K+' },
          { icon: Award, label: 'Years Active', value: '12+' },
          { icon: Briefcase, label: 'Employment Rate', value: '85%' },
        ]}
      />
      <WhyChooseUs
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgFrom={theme.whyBgFrom}
        bgTo={theme.whyBgTo}
        reasons={whyReasons}
        title="Strength Through Solidarity"
        subtitle="Every woman deserves dignity, opportunity, and a voice."
        isNGO
        stats={[
          { value: '3K+', label: 'Women Empowered' },
          { value: '85%', label: 'Employment Rate' },
          { value: '12+', label: 'Years Active' },
          { value: '20+', label: 'Partner Organisations' },
        ]}
      />
      <TestimonialsSection
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgColor="bg-white"
        isNGO
        testimonials={[
          { name: 'Geeta B.', role: 'Beneficiary', text: 'This organisation gave me the courage and skills to start my own business. I am now financially independent.' },
          { name: 'Asha M.', role: 'Beneficiary', text: 'Legal support and counselling helped me through a very difficult time. Forever grateful.' },
          { name: 'Priya K.', role: 'Volunteer', text: 'The skill training programs are incredibly well-designed. Seeing women transform is powerful.' },
          { name: 'Neha S.', role: 'Corporate Partner', text: 'Our company\'s CSR investment here has created real, verifiable impact.' },
          { name: 'Rekha D.', role: 'Beneficiary', text: 'Digital literacy training opened new career opportunities I never thought possible.' },
          { name: 'Savita R.', role: 'Community Leader', text: 'An organisation that truly walks the talk on women empowerment.' },
        ]}
      />
      <FAQSection
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgColor="bg-purple-50/30"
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
