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
import { Heart, Star, Shield, Smile, BookOpen, Sun } from 'lucide-react'

export default function ChildWelfareTemplate({ data }) {
  const theme = {
    accent: 'yellow',
    gradientFrom: 'from-amber-500',
    gradientTo: 'to-sky-400',
    bgFrom: 'from-amber-50',
    bgMid: 'via-white',
    bgTo: 'to-sky-50',
    whyBgFrom: 'from-amber-500',
    whyBgTo: 'to-sky-500',
  }

  const serviceIcons = [Heart, Star, Shield, Smile, BookOpen, Sun]

  const whyReasons = [
    { title: 'Child-Centred Care', desc: 'Every program designed with the best interests of children at the core.' },
    { title: 'Holistic Development', desc: 'Nutrition, education, health, and emotional wellbeing — all covered.' },
    { title: 'Safe Shelters', desc: 'Safe, nurturing homes for children who need protection and care.' },
    { title: 'Long-Term Support', desc: 'Following children through school, vocational training, and adulthood.' },
  ]

  const faqs = [
    { q: 'What children do you support?', a: 'We support orphaned, street, and vulnerable children from marginalised communities who lack basic care and opportunities.' },
    { q: 'How is my donation used?', a: 'Donations fund nutrition, shelter, education, healthcare, and counselling for children in our care. Full accounts are published annually.' },
    { q: 'Can I sponsor a child?', a: 'Yes, child sponsorship programs allow you to directly support a child\'s education and welfare on a monthly basis.' },
    { q: 'Are your shelters government registered?', a: 'All our shelters and programs are registered with relevant state and central authorities and comply with the Juvenile Justice Act.' },
    { q: 'How do I arrange a visit to see your work?', a: 'We welcome supervised visits from donors and well-wishers. Please contact us to schedule a visit.' },
  ]

  const ngoName = data?.clinic_name || data?.org_name || 'Sunshine Child Welfare Foundation'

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
          { value: '2K+', label: 'Children Supported' },
          { value: '10 Yrs', label: 'Impact' },
          { value: '50+', label: 'Volunteers' },
        ]}
        trustBadges={['JJ Act Compliant', '80G Registered', 'CBI Verified']}
      />
      <ServicesSection
        data={data}
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        icons={serviceIcons}
        sectionTitle="Our Child Welfare Programs"
        sectionSubtitle="Giving every child the chance to thrive and fulfil their potential"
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
          { icon: Heart, label: 'Children Supported', value: '2K+' },
          { icon: BookOpen, label: 'Years Active', value: '10+' },
          { icon: Sun, label: 'Volunteers', value: '50+' },
        ]}
      />
      <WhyChooseUs
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgFrom={theme.whyBgFrom}
        bgTo={theme.whyBgTo}
        reasons={whyReasons}
        title="Every Child Deserves a Future"
        subtitle="We believe no child should be left behind."
        isNGO
        stats={[
          { value: '2K+', label: 'Children Supported' },
          { value: '95%', label: 'Program Success' },
          { value: '10+', label: 'Years Active' },
          { value: '50+', label: 'Active Volunteers' },
        ]}
      />
      <TestimonialsSection
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgColor="bg-white"
        isNGO
        testimonials={[
          { name: 'Ramesh S.', role: 'Donor', text: 'Seeing the joy in these children\'s eyes at the visit made me a lifelong supporter.' },
          { name: 'Leela D.', role: 'Volunteer', text: 'The organisation is very transparent and the staff genuinely cares for each child.' },
          { name: 'Suresh N.', role: 'Corporate Sponsor', text: 'Their child sponsorship program is well-managed and impact is well-documented.' },
          { name: 'Anita B.', role: 'Parent of Beneficiary', text: 'My child received education and healthcare support that changed our family\'s trajectory.' },
          { name: 'Mahesh K.', role: 'Former Beneficiary', text: 'I grew up in their shelter. Today I have a job and give back to the same foundation.' },
          { name: 'Poonam R.', role: 'Volunteer', text: 'A truly child-centred organisation. Every decision puts children first.' },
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
