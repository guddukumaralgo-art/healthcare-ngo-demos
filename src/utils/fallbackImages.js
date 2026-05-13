const BASE = 'https://images.unsplash.com/'

const IDS = {
  dentist: 'photo-1606811971618-4486d14f3f99',
  dermatologist: 'photo-1570172619644-dfd03ed5d881',
  physiotherapy: 'photo-1571019613454-1cb2f99b2d8b',
  'diagnostic-center': 'photo-1579154204601-01588f351e67',
  hospital: 'photo-1519494026892-80bbd2d6fd0d',
  ayurveda: 'photo-1544161515-4ab6ce6db874',
  education: 'photo-1503676260728-1c00da094a0b',
  'women-empowerment': 'photo-1573497620053-ea5300f94f21',
  'child-welfare': 'photo-1488521787991-ed7bbaae773c',
  environment: 'photo-1441974231531-c6227db76b6e',
  'rural-development': 'photo-1589923188900-85dae523342b',
  'health-ngo': 'photo-1576091160550-2173dba999ef',
}

export function getFallbackImage(businessType, width = 1200) {
  const id = IDS[businessType] || IDS['hospital']
  return `${BASE}${id}?auto=format&fit=crop&w=${width}&q=80`
}

export default IDS
