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
import { Heart, Activity, Stethoscope, Users, Shield, Ambulance } from 'lucide-react'

export default function HealthNGOTemplate({ data }) {
  const theme = {
    accent: 'red',
    gradientFrom: 'from-red-600',
    gradientTo: 'to-rose-400',
    bgFrom: 'from-red-50',
    bgMid: 'via-white',
    bgTo: 'to-rose-50',
    whyBgFrom: 'from-red-700',
    whyBgTo: 'to-rose-600',
  }

  const serviceIcons = [Heart, Activity, Stethoscope, Users, Shield, Ambulance]

  const whyReasons = [
    { title: 'Last-Mile Outreach', desc: 'Reaching the most remote and underserved communities with quality healthcare.' },
    { title: 'Mobile Medical Units', desc: 'Equipped mobile clinics bringing diagnostics and treatment to doorsteps.' },
    { title: 'Trained Local Workers', desc: 'Community health workers trained and deployed in every village we serve.' },
    { title: 'Free for Beneficiaries', desc: 'All healthcare services provided completely free to eligible beneficiaries.' },
  ]

  const faqs = [
    { q: 'What health services do you provide free of cost?', a: 'We provide free OPD consultations, basic diagnostics, essential medicines, maternal care, and preventive health education.' },
    { q: 'Which areas do you cover?', a: 'We operate in underserved tribal, rural, and urban slum areas. Contact us to know if your area is covered.' },
    { q: 'How can doctors volunteer?', a: 'We welcome volunteer doctors for regular camps and tele-consultation programs. Contact us with your speciality and availability.' },
    { q: 'Do you run health camps?', a: 'Yes, we organise regular health camps covering general health, dental, eye, maternal, and child health screenings.' },
    { q: 'How is medical aid quality ensured?', a: 'All medicines are procured from licensed suppliers, and clinical protocols follow government and WHO guidelines.' },
  ]

  const ngoName = data?.clinic_name || data?.org_name || 'Aarogya Health Foundation'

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
          { value: '200K+', label: 'Patients Served' },
          { value: '300+', label: 'Health Camps' },
          { value: '10 Yrs', label: 'Outreach' },
        ]}
        trustBadges={['80G Registered', 'FCRA Compliant', 'MoHFW Partner']}
      />
      <ServicesSection
        data={data}
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        icons={serviceIcons}
        sectionTitle="Medical Outreach Programs"
        sectionSubtitle="Free quality healthcare for those who need it most"
      />
      <AboutSection
        data={data}
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgColor="bg-red-50/40"
        title={`About ${ngoName}`}
        isNGO
        highlights={[
          { icon: Heart, label: 'Patients Served', value: '200K+' },
          { icon: Activity, label: 'Health Camps', value: '300+' },
          { icon: Shield, label: 'Years Active', value: '10+' },
        ]}
      />
      <WhyChooseUs
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgFrom={theme.whyBgFrom}
        bgTo={theme.whyBgTo}
        reasons={whyReasons}
        title="Healthcare as a Human Right"
        subtitle="No one should suffer for lack of access to quality medical care."
        isNGO
        stats={[
          { value: '200K+', label: 'Patients Served' },
          { value: '300+', label: 'Health Camps' },
          { value: '10+', label: 'Years Active' },
          { value: '500+', label: 'Medical Volunteers' },
        ]}
      />
      <TestimonialsSection
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgColor="bg-white"
        isNGO
        testimonials={[
          { name: 'Champa Devi', role: 'Beneficiary', text: 'The mobile clinic came to our village and my daughter got treated for free. We are so grateful.' },
          { name: 'Dr. Priya S.', role: 'Volunteer Doctor', text: 'Volunteering here opened my eyes to the scale of need. The organisation is very well-run.' },
          { name: 'Mahesh K.', role: 'Donor', text: 'Completely transparent with fund usage. I can see exactly where my donation is going.' },
          { name: 'Sushila B.', role: 'Beneficiary', text: 'Eye camp here restored my husband\'s vision. We are overwhelmed with gratitude.' },
          { name: 'Rajan M.', role: 'Corporate Partner', text: 'Our healthcare CSR is channelled through them — professional, impactful, and accountable.' },
          { name: 'Anjali N.', role: 'Community Health Worker', text: 'Training provided by the NGO has made me a confident healthcare worker in my village.' },
        ]}
      />
      <FAQSection
        accent={theme.accent}
        gradientFrom={theme.gradientFrom}
        gradientTo={theme.gradientTo}
        bgColor="bg-red-50/30"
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
