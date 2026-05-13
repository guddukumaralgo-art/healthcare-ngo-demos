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
import { FileText, Microscope, Radio, Scan, BarChart2, Clock } from 'lucide-react'

export default function DiagnosticCenterTemplate({ data }) {
  const theme = {
    accent: 'sky',
    gradientFrom: 'from-sky-500',
    gradientTo: 'to-indigo-500',
    bgFrom: 'from-sky-50',
    bgMid: 'via-white',
    bgTo: 'to-indigo-50',
    whyBgFrom: 'from-sky-600',
    whyBgTo: 'to-indigo-600',
  }

  const serviceIcons = [FileText, Microscope, Radio, Scan, BarChart2, Clock]

  const whyReasons = [
    { title: 'NABL Accredited', desc: 'Quality-assured lab processes meeting national and international standards.' },
    { title: 'Rapid Reports', desc: 'Digital reports delivered within hours for urgent diagnostics.' },
    { title: 'Latest Machines', desc: '3T MRI, 128-slice CT, and advanced pathology equipment.' },
    { title: 'Home Collection', desc: 'Convenient sample collection at your doorstep.' },
  ]

  const faqs = [
    { q: 'Do you offer home sample collection?', a: 'Yes, we offer home sample collection for blood tests and other diagnostic tests at scheduled times.' },
    { q: 'How do I get my reports?', a: 'Reports are available on our online portal, via WhatsApp, and in person. Most reports are ready within 24 hours.' },
    { q: 'Are you NABL accredited?', a: 'Our lab processes meet NABL quality standards for accurate and reliable diagnostic results.' },
    { q: 'Do you accept insurance?', a: 'We are empanelled with major insurance companies. Please carry your insurance card at the time of visit.' },
    { q: 'Can I book a full body checkup?', a: 'Yes, we offer various preventive health checkup packages for different age groups and health needs.' },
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
          { value: '50K+', label: 'Tests Done' },
          { value: '200+', label: 'Test Types' },
          { value: '24hr', label: 'Reports' },
        ]}
        trustBadges={['NABL Quality Standards', 'Digital Reports', 'Home Collection']}
      />
      <ServicesSection
        data={data}
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        icons={serviceIcons}
        sectionTitle="Diagnostic Services"
        sectionSubtitle="Precision diagnostics with cutting-edge technology"
      />
      <AboutSection
        data={data}
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgColor="bg-sky-50/40"
        title="About Our Diagnostic Centre"
        highlights={[
          { icon: FileText, label: 'Tests Done', value: '50K+' },
          { icon: BarChart2, label: 'Test Types', value: '200+' },
          { icon: Clock, label: 'Report Time', value: '24hr' },
        ]}
      />
      <WhyChooseUs
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgFrom={theme.whyBgFrom}
        bgTo={theme.whyBgTo}
        reasons={whyReasons}
        title="Precision You Can Trust"
        subtitle="Accurate diagnostics for better clinical decisions."
      />
      <TestimonialsSection
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgColor="bg-white"
        testimonials={[
          { name: 'Dr. Sharma', role: 'Referring Doctor', text: 'Reports are always accurate and delivered on time. Best diagnostic centre we work with.' },
          { name: 'Ramesh G.', role: 'Patient', text: 'Home collection service is very convenient. Reports on WhatsApp the same day.' },
          { name: 'Shalini M.', role: 'Patient', text: 'MRI done here was excellent quality. Very professional staff and clean facility.' },
          { name: 'Vinod K.', role: 'Patient', text: 'Annual health checkup package covers everything. Great value and thorough reports.' },
          { name: 'Priya S.', role: 'Patient', text: 'Very systematic and organised. Minimal waiting time and efficient processes.' },
          { name: 'Arun T.', role: 'Patient', text: 'Trusted this centre for all my family\'s diagnostics for years. Never disappointed.' },
        ]}
      />
      <FAQSection
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgColor="bg-sky-50/30"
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
