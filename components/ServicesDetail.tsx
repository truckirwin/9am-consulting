import Link from 'next/link'

const services = [
  {
    category: 'Align',
    title: 'Assess Readiness',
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
    ],
    slug: 'assess-readiness'
  },
  {
    category: 'Align',
    title: 'Prioritize Use Cases',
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
    ],
    slug: 'prioritize-use-cases'
  },
  {
    category: 'Align',
    title: 'Develop Transformation Roadmap',
    description: 'Chart the best course for building momentum without chaos. Create a phased approach that minimizes disruption while maximizing ROI.',
    benefits: [
      'Minimize disruption to ongoing operations',
      'Scale strategically with clear milestones',
      'Maximize ROI through optimized sequencing'
    ],
    deliverables: [
      'Phased Transformation Roadmap (12-36 month view)',
      'ROI Optimization Model with financial projections',
      'Disruption Minimization Strategy',
      'Change Management Plan with stakeholder engagement framework'
    ],
    slug: 'transformation-roadmap'
  },
  {
    category: 'Execute',
    title: 'Restart Stalled Initiatives',
    description: 'Restore progress by strengthening buy-in, making benefits clear, and rewarding adoption. We diagnose root causes and create recovery plans that rebuild momentum.',
    benefits: [
      'Restore momentum quickly with targeted interventions',
      'Salvage prior investments and avoid write-offs',
      'Rebuild team confidence with clear success metrics'
    ],
    deliverables: [
      'Initiative health assessment with root cause analysis',
      'Recovery plan with quick wins and milestones',
      'Revised project charter and success metrics',
      'Stakeholder re-engagement strategy'
    ],
    slug: 'restart-initiatives'
  },
  {
    category: 'Execute',
    title: 'Enhance Customer Experience',
    description: 'Engage your team to develop solutions that amplify customer value. Leverage AI and automation to create seamless, personalized experiences.',
    benefits: [
      'Improve satisfaction scores through personalized interactions',
      'Reduce service costs with intelligent automation',
      'Increase customer loyalty and lifetime value'
    ],
    deliverables: [
      'Enhanced customer touchpoints with AI-powered personalization',
      'Automated service capabilities (chatbots, self-service)',
      'Customer satisfaction improvement metrics and dashboards',
      'Journey mapping and optimization recommendations'
    ],
    slug: 'customer-experience'
  },
  {
    category: 'Execute',
    title: 'Augment Team Productivity',
    description: 'Implement AI tools that strengthen your team by meeting them where they are. Focus on practical applications that reduce manual work and improve decision quality.',
    benefits: [
      'Reduce manual work by 30-50% through intelligent automation',
      'Improve decision quality with AI-enhanced insights',
      'Enhance employee experience and job satisfaction'
    ],
    deliverables: [
      'Automated workflows and processes with AI integration',
      'AI-enhanced decision support tools and dashboards',
      'Productivity metrics dashboard with baseline comparisons',
      'Training programs and adoption support'
    ],
    slug: 'team-productivity'
  },
  {
    category: 'Execute',
    title: 'AI Security Implementation',
    description: 'Implement comprehensive security frameworks for AI systems. Ensure data privacy, model security, and compliance with industry regulations.',
    benefits: [
      'Protect sensitive data and intellectual property',
      'Ensure compliance with GDPR, CCPA, and industry standards',
      'Build trust with stakeholders through proven security practices'
    ],
    deliverables: [
      'AI Security Framework and architecture review',
      'Data privacy and protection implementation plan',
      'Model security assessment and hardening recommendations',
      'Compliance documentation and audit readiness'
    ],
    slug: 'ai-security'
  },
  {
    category: 'Optimize',
    title: 'Fortify AI Governance',
    description: 'Formalize AI guidelines so your team can innovate wisely and leadership can sleep. Establish frameworks for responsible AI use, risk management, and ethical considerations.',
    benefits: [
      'Ensure compliance with evolving AI regulations',
      'Mitigate AI risks (bias, fairness, transparency)',
      'Build stakeholder trust through clear governance'
    ],
    deliverables: [
      'AI governance policy framework with roles and responsibilities',
      'Risk assessment and monitoring tools',
      'Compliance documentation and training materials',
      'Ethical AI guidelines and review processes'
    ],
    slug: 'ai-governance'
  },
  {
    category: 'Optimize',
    title: 'Build Internal Capability',
    description: 'Develop internal expertise to sustain momentum and reduce dependence on external support. Create a learning culture that embraces continuous improvement.',
    benefits: [
      'Retain knowledge and institutional memory',
      'Reduce consulting costs over time',
      'Accelerate future initiatives with internal expertise'
    ],
    deliverables: [
      'Skills development program with certification paths',
      'Knowledge transfer workshops and train-the-trainer programs',
      'Internal playbooks and documentation libraries',
      'Community of practice and peer learning networks'
    ],
    slug: 'internal-capability'
  },
  {
    category: 'Optimize',
    title: 'Change Management Excellence',
    description: 'Ensure successful adoption through proven change management methodologies. Address resistance, build champions, and create sustainable change.',
    benefits: [
      'Increase adoption rates by 40-60%',
      'Reduce resistance through proactive engagement',
      'Create sustainable change that lasts beyond implementation'
    ],
    deliverables: [
      'Change management strategy and plan',
      'Stakeholder engagement and communication framework',
      'Resistance management and mitigation strategies',
      'Champion network development and support program'
    ],
    slug: 'change-management'
  }
]

export default function ServicesDetail() {
  const categories = ['Align', 'Execute', 'Optimize']
  
  return (
    <section className="section-padding bg-white">
      <div className="section-container">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Complete Service Offerings
          </h1>
          <p className="text-xl text-navy-700 max-w-3xl mx-auto">
            Comprehensive support for your AI and technology transformation journey
          </p>
        </div>

        {categories.map((category) => {
          const categoryServices = services.filter(s => s.category === category)
          const categoryColors = {
            'Align': 'primary',
            'Execute': 'navy',
            'Optimize': 'primary'
          }
          const color = categoryColors[category as keyof typeof categoryColors]
          
          return (
            <div key={category} className="mb-20">
              <div className={`inline-block px-6 py-2 rounded-full text-lg font-bold mb-8 ${
                color === 'primary' 
                  ? 'bg-primary-100 text-primary-600' 
                  : 'bg-navy-100 text-navy-700'
              }`}>
                {category} - {category === 'Align' ? 'Establish Baseline & Priorities' : 
                            category === 'Execute' ? 'Deliver Measurable Value' : 
                            'Ensure Sustainability'}
              </div>
              
              <div className="grid md:grid-cols-2 gap-8">
                {categoryServices.map((service, index) => (
                  <Link key={index} href={`/services/${service.slug || service.title.toLowerCase().replace(/\s+/g, '-')}`} className="card group cursor-pointer">
                    <div className="mb-4">
                      <h3 className="text-2xl font-bold mb-2 group-hover:text-primary-600 transition-colors">{service.title}</h3>
                    </div>
                    
                    <p className="text-navy-600 mb-6">{service.description}</p>
                    
                    <div className="mb-6">
                      <h4 className="font-semibold text-navy-900 mb-3">Benefits:</h4>
                      <ul className="space-y-2">
                        {service.benefits.map((benefit, idx) => (
                          <li key={idx} className="flex items-start">
                            <svg className="w-5 h-5 text-primary-600 mr-2 mt-0.5 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                            <span className="text-navy-700">{benefit}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <h4 className="font-semibold text-navy-900 mb-3">Deliverables:</h4>
                      <ol className="space-y-2 list-decimal list-inside text-navy-700">
                        {service.deliverables.map((deliverable, idx) => (
                          <li key={idx}>{deliverable}</li>
                        ))}
                      </ol>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

