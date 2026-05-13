import { Suspense, lazy, useState } from 'react'
import { templateMap, TEMPLATE_LIST } from './utils/templateMap'

const LOADING = (
  <div className="min-h-screen flex items-center justify-center bg-gray-50">
    <div className="text-center">
      <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4" />
      <p className="text-gray-500 font-medium">Loading preview...</p>
    </div>
  </div>
)

function DemoRenderer() {
  const demoData = window.__DEMO_DATA__
  if (!demoData) return null

  const businessType = demoData.business_type || 'hospital'
  const TemplateComponent = templateMap[businessType]

  if (!TemplateComponent) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 p-8">
        <div className="text-center max-w-md">
          <h1 className="text-2xl font-bold text-gray-900 mb-3">Template Not Found</h1>
          <p className="text-gray-500 mb-2">No template for business type: <code className="bg-gray-100 px-2 py-0.5 rounded">{businessType}</code></p>
          <p className="text-sm text-amber-600">Unofficial sample concept — created for design preview only.</p>
        </div>
      </div>
    )
  }

  return (
    <Suspense fallback={LOADING}>
      <TemplateComponent data={demoData} />
    </Suspense>
  )
}

const CATEGORY_COLORS = {
  Healthcare: 'bg-blue-100 text-blue-700 border-blue-200',
  NGO: 'bg-green-100 text-green-700 border-green-200',
}

const ACCENT_COLORS = {
  cyan: 'bg-cyan-500',
  rose: 'bg-rose-500',
  emerald: 'bg-emerald-500',
  sky: 'bg-sky-500',
  navy: 'bg-blue-800',
  green: 'bg-green-600',
  blue: 'bg-blue-600',
  purple: 'bg-purple-600',
  yellow: 'bg-amber-500',
  brown: 'bg-amber-700',
  red: 'bg-red-600',
}

function DevPreview() {
  const [selected, setSelected] = useState(null)
  const [filter, setFilter] = useState('All')

  const filtered = filter === 'All'
    ? TEMPLATE_LIST
    : TEMPLATE_LIST.filter(t => t.category === filter)

  if (selected) {
    const TemplateComponent = templateMap[selected.key]
    const sampleData = {
      clinic_name: selected.label + ' Demo',
      org_name: selected.label + ' Demo',
      doctor_name: 'Dr. Sample Doctor',
      specialty: selected.label,
      business_type: selected.key,
      phone: '+91 98765 43210',
      email: 'info@sample.com',
      address: '123 Sample Street, Mumbai, India',
      cta_link: 'https://wa.me/919876543210',
      headline: 'Premium ' + selected.label + ' Services',
      subheadline: 'Excellence in every aspect of care, tailored for you.',
      services: 'Service One|Service Two|Service Three|Service Four|Service Five|Service Six',
      about: `${selected.label} Demo is a sample preview demonstrating the premium template design. This is an unofficial sample concept created for design preview only.`,
    }

    return (
      <Suspense fallback={LOADING}>
        <TemplateComponent data={sampleData} />
      </Suspense>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white">
      {/* Header */}
      <div className="max-w-7xl mx-auto px-6 py-16 text-center">
        <div className="inline-block bg-amber-500/20 border border-amber-500/30 rounded-full px-4 py-1.5 text-amber-400 text-sm font-semibold mb-6">
          Development Preview Mode
        </div>
        <h1 className="text-5xl font-black mb-4 bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          Healthcare & NGO Demo Generator
        </h1>
        <p className="text-gray-400 text-lg max-w-2xl mx-auto mb-2">
          12 premium templates ready for batch generation. Click any template to preview it live.
        </p>
        <p className="text-amber-500/70 text-sm">
          Unofficial sample concepts — created for design preview only.
        </p>
      </div>

      {/* Filter tabs */}
      <div className="max-w-7xl mx-auto px-6 mb-10">
        <div className="flex gap-3 justify-center">
          {['All', 'Healthcare', 'NGO'].map(tab => (
            <button
              key={tab}
              onClick={() => setFilter(tab)}
              className={`px-6 py-2.5 rounded-full font-semibold text-sm transition-all ${
                filter === tab
                  ? 'bg-white text-gray-900 shadow-lg'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              {tab}
              <span className="ml-2 text-xs opacity-60">
                ({tab === 'All' ? TEMPLATE_LIST.length : TEMPLATE_LIST.filter(t => t.category === tab).length})
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Template grid */}
      <div className="max-w-7xl mx-auto px-6 pb-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {filtered.map(template => (
            <button
              key={template.key}
              onClick={() => setSelected(template)}
              className="group bg-white/5 hover:bg-white/10 border border-white/10 hover:border-white/20 rounded-2xl p-5 text-left transition-all hover:scale-[1.02] hover:shadow-2xl"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`w-3 h-3 rounded-full ${ACCENT_COLORS[template.accent] || 'bg-gray-500'}`} />
                <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${CATEGORY_COLORS[template.category]}`}>
                  {template.category}
                </span>
              </div>
              <h3 className="font-bold text-white text-lg mb-1 group-hover:text-white/90">{template.label}</h3>
              <p className="text-gray-500 text-sm mb-4">
                {template.key.replace(/-/g, ' ')} template
              </p>
              <div className="flex items-center gap-2 text-xs font-semibold text-gray-400 group-hover:text-gray-300">
                <span>Preview Template</span>
                <span>→</span>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-12 text-center text-gray-600 text-sm">
          <p>Run <code className="bg-white/5 px-2 py-0.5 rounded">npm run generate:all</code> to generate all publish pages.</p>
          <p className="mt-1">Run <code className="bg-white/5 px-2 py-0.5 rounded">npx serve publish</code> to preview generated pages.</p>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  if (window.__DEMO_DATA__) {
    return <DemoRenderer />
  }
  return <DevPreview />
}
