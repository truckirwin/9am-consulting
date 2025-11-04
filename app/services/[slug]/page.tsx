import { notFound } from 'next/navigation'
import Link from 'next/link'

const services = [
  {
    slug: 'assess-readiness',
    title: 'Assess Readiness',
    category: 'Align',
    description: 'Understand your current state and critical gaps before committing time and resources. Comprehensive assessment of organizational, technical, and cultural readiness for AI and technology transformation.',
    benefits: [
      'Identify capability gaps across people, processes, and technology',
      'Reduce implementation risk through early detection of blockers',
      'Build stakeholder alignment with data-driven insights'
    ],
    deliverables: [
      'Readiness assessment report with scoring across 12 dimensions',
      'Priority recommendations with effort estimates and ROI projections',
      'Risk register and mitigation strategies',
      'Organizational maturity roadmap'
    ]
  },
  {
    slug: 'prioritize-use-cases',
    title: 'Prioritize Use Cases',
    category: 'Align',
    description: 'Identify which initiatives offer the clearest path to the most value. We help you focus on high-impact opportunities that align with your business objectives.',
    benefits: [
      'Focus resources effectively on highest-value opportunities',
      'Accelerate time to value with strategic sequencing',
      'Validate business impact with clear metrics and KPIs'
    ],
    deliverables: [
      'Prioritized use case portfolio with ROI projections',
      'Business case templates and impact models',
      'Implementation sequencing recommendations',
      'Quick-win identification matrix'
    ]
  }
]

export default function ServiceDetailPage({ params }: { params: { slug: string } }) {
  const service = services.find(s => s.slug === params.slug)
  
  if (!service) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="section-container section-padding">
        <Link href="/services" className="text-primary-600 hover:text-primary-700 mb-8 inline-flex items-center">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Services
        </Link>
        
        <div className="max-w-4xl">
          <div className="inline-block px-4 py-2 rounded-full bg-primary-100 text-primary-600 text-sm font-semibold mb-6">
            {service.category}
          </div>
          
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-navy-900">{service.title}</h1>
          
          <p className="text-xl text-navy-700 mb-12 leading-relaxed">{service.description}</p>
          
          <div className="grid md:grid-cols-2 gap-12 mb-12">
            <div>
              <h2 className="text-2xl font-bold mb-6 text-navy-900">Benefits</h2>
              <ul className="space-y-4">
                {service.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start">
                    <svg className="w-6 h-6 text-primary-600 mr-3 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-lg text-navy-700">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div>
              <h2 className="text-2xl font-bold mb-6 text-navy-900">Deliverables</h2>
              <ol className="space-y-4 list-decimal list-inside">
                {service.deliverables.map((deliverable, idx) => (
                  <li key={idx} className="text-lg text-navy-700">{deliverable}</li>
                ))}
              </ol>
            </div>
          </div>
          
          <div className="border-t border-navy-200 pt-12">
            <Link href="/#contact" className="btn-primary">
              Get Started
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

