import { lazy } from 'react'

const DentistTemplate = lazy(() => import('../templates/DentistTemplate'))
const DermatologistTemplate = lazy(() => import('../templates/DermatologistTemplate'))
const PhysiotherapyTemplate = lazy(() => import('../templates/PhysiotherapyTemplate'))
const DiagnosticCenterTemplate = lazy(() => import('../templates/DiagnosticCenterTemplate'))
const HospitalTemplate = lazy(() => import('../templates/HospitalTemplate'))
const AyurvedaTemplate = lazy(() => import('../templates/AyurvedaTemplate'))
const EducationNGOTemplate = lazy(() => import('../templates/EducationNGOTemplate'))
const WomenEmpowermentTemplate = lazy(() => import('../templates/WomenEmpowermentTemplate'))
const ChildWelfareTemplate = lazy(() => import('../templates/ChildWelfareTemplate'))
const EnvironmentTemplate = lazy(() => import('../templates/EnvironmentTemplate'))
const RuralDevelopmentTemplate = lazy(() => import('../templates/RuralDevelopmentTemplate'))
const HealthNGOTemplate = lazy(() => import('../templates/HealthNGOTemplate'))

export const templateMap = {
  dentist: DentistTemplate,
  dermatologist: DermatologistTemplate,
  physiotherapy: PhysiotherapyTemplate,
  'diagnostic-center': DiagnosticCenterTemplate,
  hospital: HospitalTemplate,
  ayurveda: AyurvedaTemplate,
  education: EducationNGOTemplate,
  'women-empowerment': WomenEmpowermentTemplate,
  'child-welfare': ChildWelfareTemplate,
  environment: EnvironmentTemplate,
  'rural-development': RuralDevelopmentTemplate,
  'health-ngo': HealthNGOTemplate,
}

export const TEMPLATE_LIST = [
  { key: 'dentist', label: 'Dentist', category: 'Healthcare', accent: 'cyan' },
  { key: 'dermatologist', label: 'Dermatologist', category: 'Healthcare', accent: 'rose' },
  { key: 'physiotherapy', label: 'Physiotherapy', category: 'Healthcare', accent: 'emerald' },
  { key: 'diagnostic-center', label: 'Diagnostic Center', category: 'Healthcare', accent: 'sky' },
  { key: 'hospital', label: 'Hospital', category: 'Healthcare', accent: 'navy' },
  { key: 'ayurveda', label: 'Ayurveda', category: 'Healthcare', accent: 'green' },
  { key: 'education', label: 'Education NGO', category: 'NGO', accent: 'blue' },
  { key: 'women-empowerment', label: 'Women Empowerment', category: 'NGO', accent: 'purple' },
  { key: 'child-welfare', label: 'Child Welfare', category: 'NGO', accent: 'yellow' },
  { key: 'environment', label: 'Environment', category: 'NGO', accent: 'green' },
  { key: 'rural-development', label: 'Rural Development', category: 'NGO', accent: 'brown' },
  { key: 'health-ngo', label: 'Health NGO', category: 'NGO', accent: 'red' },
]

export default templateMap
