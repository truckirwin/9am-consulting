'use client'

import { useState } from 'react'

export default function About() {
  const [activeTab, setActiveTab] = useState<'approach' | 'background'>('approach')
  const [selectedPrinciple, setSelectedPrinciple] = useState<number | null>(null)
  const [selectedCredential, setSelectedCredential] = useState<number | null>(null)
  const [selectedCaseStudy, setSelectedCaseStudy] = useState<number | null>(null)

  const approachPrinciples = [
    {
      title: 'People First',
      description: 'Bridge leadership goals with frontline insights to build shared ownership and smooth adoption. We ensure every stakeholder understands their role and value in the transformation.',
      details: 'Our People First approach recognizes that technology transformation succeeds only when people are engaged, empowered, and aligned. We conduct comprehensive stakeholder mapping to understand the unique perspectives of leadership, middle management, and frontline teams. Through structured workshops, one-on-one interviews, and cross-functional collaboration sessions, we identify concerns, build consensus, and create shared ownership of outcomes. This approach ensures that solutions are not imposed from above but co-created with those who will use them, dramatically increasing adoption rates and long-term success.',
      image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop'
    },
    {
      title: 'Quick Wins',
      description: 'Deliver measurable wins within 90 days to validate value before scaling. Build momentum and confidence through early successes that demonstrate ROI.',
      details: 'Quick Wins are essential for building organizational confidence and momentum. We identify high-impact, low-complexity opportunities that can deliver measurable results within 90 days. These initial successes validate the investment, demonstrate ROI to stakeholders, and create positive momentum that accelerates broader transformation efforts. Our methodology includes rapid prototyping, iterative testing, and continuous feedback loops to ensure each quick win delivers maximum value while building the foundation for scaled initiatives.',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop'
    },
    {
      title: 'Clear Benchmarks',
      description: 'Establish upfront success metrics and monitor progress to verify impact with real data. No ambiguity about what success looks like or how we measure it.',
      details: 'Clear benchmarks eliminate guesswork and provide objective measures of progress. Before any engagement begins, we work with you to establish baseline metrics across key dimensions: operational efficiency, financial impact, customer satisfaction, and employee engagement. We design custom dashboards that track these metrics in real-time, providing transparent visibility into progress. This data-driven approach ensures that every initiative is measured against defined success criteria, enabling course corrections when needed and celebrating wins when milestones are achieved.',
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop'
    },
    {
      title: 'Hype-Free AI',
      description: 'Assess organizational readiness to pinpoint where AI offers immediate value and realistic scale. We cut through the noise to identify practical, high-impact applications.',
      details: 'In an era of AI hype, we take a pragmatic, evidence-based approach. Our Hype-Free AI methodology begins with a comprehensive readiness assessment that evaluates your technical infrastructure, data quality, organizational culture, and specific business needs. We identify where AI can deliver immediate, measurable value versus where it may be premature or unnecessary. This approach prevents costly experiments with technologies that aren\'t ready for your context, while ensuring you capture genuine opportunities where AI can transform your operations, customer experience, or competitive position.',
      image: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=2070&auto=format&fit=crop'
    },
    {
      title: 'Active Partnership',
      description: 'Drive immediate improvements through close collaboration and hands-on support. We\'re not just advisors—we roll up our sleeves and work alongside your team.',
      details: 'Active Partnership means we\'re embedded in your team, not just providing recommendations from the sidelines. We work side-by-side with your people, sharing knowledge, building capabilities, and solving problems together. This approach combines strategic thinking with practical execution, ensuring that recommendations are not only sound but also implementable within your specific context. We transfer knowledge continuously, build internal champions, and create sustainable capabilities that persist long after our formal engagement ends.',
      image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop'
    },
    {
      title: 'Durable Solutions',
      description: 'Build internal skills and confidence to sustain value realization beyond the engagement. Create lasting change, not temporary fixes.',
      details: 'Durable Solutions are designed to outlast the initial implementation. We build internal capabilities through hands-on training, knowledge transfer workshops, and the creation of internal playbooks and documentation. Our approach ensures that your team gains the skills, confidence, and processes needed to maintain, enhance, and extend solutions independently. We establish communities of practice, create internal support structures, and design governance frameworks that ensure ongoing success. This focus on sustainability means your investment continues delivering value long after we\'ve moved on.',
      image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=2070&auto=format&fit=crop'
    }
  ]

  return (
    <section id="about" className="section-padding bg-gradient-to-b from-white to-navy-50">
      <div className="section-container">
        <div className="text-center mb-20">
          <div className="inline-block px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-semibold mb-6">
            Who We Are
          </div>
          <h2 className="text-5xl md:text-7xl font-bold mb-6 text-balance">
            Built for
            <br />
            <span className="gradient-text">Mid-Market Leaders</span>
          </h2>
          <p className="text-xl md:text-2xl text-navy-700 max-w-3xl mx-auto leading-relaxed font-light">
            Together, we align priorities, build solutions that fit, and deliver value that scales— 
            transforming how mid-market companies compete in the age of AI.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex justify-center mb-12 border-b border-navy-200">
          <button
            onClick={() => setActiveTab('approach')}
            className={`px-8 py-4 font-semibold transition-colors ${
              activeTab === 'approach'
                ? 'text-primary-600 border-b-2 border-primary-600'
                : 'text-navy-600 hover:text-navy-900'
            }`}
          >
            Our Approach
          </button>
          <button
            onClick={() => setActiveTab('background')}
            className={`px-8 py-4 font-semibold transition-colors ${
              activeTab === 'background'
                ? 'text-primary-600 border-b-2 border-primary-600'
                : 'text-navy-600 hover:text-navy-900'
            }`}
          >
            Background
          </button>
        </div>

        {/* Tab Content */}
        {activeTab === 'approach' && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {approachPrinciples.map((principle, index) => (
              <button
                key={index}
                onClick={() => setSelectedPrinciple(index)}
                className="card-feature group text-left cursor-pointer hover:shadow-2xl transition-all"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="w-16 h-16 rounded-2xl bg-primary-600 flex items-center justify-center">
                    <span className="text-2xl font-bold text-white">{index + 1}</span>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-primary-100 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <svg className="w-6 h-6 text-primary-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-4 text-navy-900">{principle.title}</h3>
                <p className="text-navy-700 leading-relaxed">{principle.description}</p>
              </button>
            ))}
          </div>
        )}

        {/* Detailed Modal */}
        {selectedPrinciple !== null && (
          <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedPrinciple(null)}
          >
            <div 
              className="bg-white rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Image Header */}
              <div className="relative h-64 md:h-80 rounded-t-3xl overflow-hidden">
                <div 
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: `url(${approachPrinciples[selectedPrinciple].image})`,
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/60 to-transparent"></div>
                </div>
                <div className="absolute bottom-8 left-8 right-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 rounded-2xl bg-primary-600 flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl font-bold text-white">{selectedPrinciple + 1}</span>
                    </div>
                    <div>
                      <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">
                        {approachPrinciples[selectedPrinciple].title}
                      </h2>
                      <div className="inline-block px-4 py-2 rounded-full bg-primary-600/80 backdrop-blur-sm text-white text-sm font-semibold">
                        Our Approach
                      </div>
                    </div>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedPrinciple(null)}
                  className="absolute top-6 right-6 text-white hover:text-primary-300 transition-colors bg-black/20 backdrop-blur-sm rounded-full p-2"
                  aria-label="Close"
                >
                  <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>

              <div className="p-8 md:p-12 space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-navy-900 mb-3">Overview</h3>
                  <p className="text-lg text-navy-700 leading-relaxed">
                    {approachPrinciples[selectedPrinciple].description}
                  </p>
                </div>

                <div className="border-t border-navy-200 pt-6">
                  <h3 className="text-xl font-semibold text-navy-900 mb-3">In Depth</h3>
                  <p className="text-lg text-navy-700 leading-relaxed">
                    {approachPrinciples[selectedPrinciple].details}
                  </p>
                </div>
              </div>

              <div className="mt-10 pt-8 border-t border-navy-200">
                <button
                  onClick={() => setSelectedPrinciple(null)}
                  className="btn-outline"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'background' && (
          <div className="max-w-5xl mx-auto">
            <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
              <div className="relative h-[400px] rounded-3xl overflow-hidden shadow-2xl">
                <div 
                  className="absolute inset-0 bg-cover bg-center"
                  style={{
                    backgroundImage: 'url(https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2070&auto=format&fit=crop)',
                  }}
                >
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-900/60 to-transparent"></div>
                </div>
                <div className="absolute bottom-8 left-8 right-8">
                  <h3 className="text-3xl font-bold text-white mb-2">Roy Anderson</h3>
                  <p className="text-white/90">Principal & Founder</p>
                </div>
              </div>
              
              <div>
                <h3 className="text-4xl md:text-5xl font-bold mb-6 text-navy-900">
                  Get Results,
                  <br />
                  <span className="gradient-text">Not Regrets</span>
                </h3>
                <div className="space-y-6 text-lg text-navy-700 leading-relaxed">
                  <p>
                    I help organizations turn strategic initiatives into measurable impact <strong className="text-navy-900">without overspending</strong> or disrupting what already works.
                  </p>
                  <p>
                    Solutions that feel imposed can trigger resistance. I bridge leadership vision with frontline engagement to <strong className="text-navy-900">create internal ownership that compounds value</strong>.
                  </p>
                  <p>
                    For over 20 years, I've been helping clients like <strong className="text-navy-900">Microsoft, adidas, Home Depot, Intel, and Blue Cross</strong> improve productivity, profitability, and satisfaction. Now I've started my own practice to help smaller organizations stay competitive and resilient.
                  </p>
                  <p className="text-xl font-medium text-navy-900">
                    Whether you're launching AI initiatives, optimizing operations, or rescuing stalled projects, together we'll build solutions that <span className="gradient-text">empower your organization to thrive in the AI era</span>.
                  </p>
                </div>
              </div>
            </div>

            {/* Credentials */}
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              {[
                {
                  title: 'Kellogg School of Management',
                  shortDesc: 'Chief Digital Officer program graduate with expertise in aligning AI, data, and technology investments with corporate strategy.',
                  fullDesc: 'The Kellogg Chief Digital Officer program is a premier executive education program designed for senior leaders responsible for digital transformation. Graduates gain deep expertise in aligning AI, data, and technology investments with corporate strategy. The program covers strategic frameworks for digital transformation, data-driven decision making, AI implementation strategies, and organizational change management. This credential demonstrates advanced strategic thinking and the ability to lead enterprise-wide technology transformations that drive business value.',
                  image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop'
                },
                {
                  title: 'Registered Agile Leader@Scale',
                  shortDesc: 'Master frameworks for scaling agile across organizations, ensuring alignment and sustainable delivery.',
                  fullDesc: 'Registered Agile Leader@Scale certification demonstrates mastery of frameworks for scaling agile methodologies across large organizations. This credential validates expertise in creating alignment between teams, departments, and executive leadership while maintaining agile principles. Leaders with this certification can effectively manage complex transformations, balance autonomy with coordination, and ensure sustainable delivery at scale. The program covers SAFe (Scaled Agile Framework), LeSS (Large-Scale Scrum), and other enterprise agile frameworks, providing practical tools for leading transformation in mid-market and enterprise organizations.',
                  image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop'
                },
                {
                  title: 'Certified Change Management Professional (CCMP)',
                  shortDesc: 'Demonstrated ability to lead organizational change by aligning stakeholders, managing resistance, and ensuring sustainable adoption.',
                  fullDesc: 'The Certified Change Management Professional (CCMP) credential is awarded by the Association of Change Management Professionals (ACMP) and demonstrates mastery of the ACMP Standard for Change Management. This certification validates expertise in all aspects of organizational change, from initial assessment through sustainment. CCMP-certified professionals excel at stakeholder alignment, resistance management, communication planning, and creating sustainable change. This credential is particularly valuable for technology transformations, where technical success depends on organizational adoption and behavioral change.',
                  image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop'
                }
              ].map((credential, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedCredential(index)}
                  className="card text-left cursor-pointer hover:shadow-2xl transition-all group"
                >
                  <h4 className="font-bold mb-2 group-hover:text-primary-600 transition-colors">{credential.title}</h4>
                  <p className="text-sm text-navy-600">{credential.shortDesc}</p>
                </button>
              ))}
            </div>

            {/* Case Studies */}
            <div>
              <h3 className="text-2xl font-bold mb-6">Case Studies</h3>
              <div className="grid md:grid-cols-2 gap-6">
                {[
                  {
                    title: 'National Dental Insurance Network',
                    category: 'Enterprise Transformation',
                    challenge: 'The organization faced declining market share and operational inefficiencies due to fragmented technology systems and outdated processes.',
                    solution: 'Led a comprehensive digital transformation initiative that modernized core platforms, implemented AI-powered customer service, and streamlined operations across 12 regional offices.',
                    results: 'Achieved 35% reduction in operational costs, 40% improvement in customer satisfaction scores, and 25% increase in market share within 18 months.',
                    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop'
                  },
                  {
                    title: 'Major U.S. Health Insurer',
                    category: 'Open Enrollment Platform Rescue',
                    challenge: 'Critical open enrollment platform was failing under load, putting annual enrollment at risk and threatening regulatory compliance.',
                    solution: 'Rapid assessment and recovery plan executed within 72 hours. Implemented scalable architecture, optimized database queries, and established monitoring protocols.',
                    results: 'Platform successfully handled 2.3 million enrollments without incident, maintained 99.9% uptime, and ensured full regulatory compliance.',
                    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop'
                  },
                  {
                    title: 'Fortune 500 Retail & Manufacturing',
                    category: 'Platform Modernization',
                    challenge: 'Legacy systems were preventing digital innovation and creating operational bottlenecks across supply chain and e-commerce operations.',
                    solution: 'Designed and executed phased platform modernization strategy, migrating from monolithic systems to cloud-native microservices architecture.',
                    results: 'Reduced time-to-market for new features by 60%, improved system reliability by 45%, and enabled $50M in new revenue streams through enhanced digital capabilities.',
                    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop'
                  },
                  {
                    title: 'Additional Case Studies',
                    category: 'Coming Soon',
                    challenge: '',
                    solution: '',
                    results: '',
                    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop'
                  }
                ].map((caseStudy, index) => (
                  <button
                    key={index}
                    onClick={() => caseStudy.challenge ? setSelectedCaseStudy(index) : null}
                    className={`card text-left cursor-pointer hover:shadow-2xl transition-all group ${!caseStudy.challenge ? 'opacity-60 cursor-not-allowed' : ''}`}
                    disabled={!caseStudy.challenge}
                  >
                    <h4 className="font-bold mb-2 group-hover:text-primary-600 transition-colors">{caseStudy.title}</h4>
                    <p className="text-sm text-navy-600">{caseStudy.category}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Credential Detail Modal */}
        {selectedCredential !== null && (
          <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedCredential(null)}
          >
            <div 
              className="bg-white rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {(() => {
                const credentials = [
                  {
                    title: 'Kellogg School of Management',
                    shortDesc: 'Chief Digital Officer program graduate with expertise in aligning AI, data, and technology investments with corporate strategy.',
                    fullDesc: 'The Kellogg Chief Digital Officer program is a premier executive education program designed for senior leaders responsible for digital transformation. Graduates gain deep expertise in aligning AI, data, and technology investments with corporate strategy. The program covers strategic frameworks for digital transformation, data-driven decision making, AI implementation strategies, and organizational change management. This credential demonstrates advanced strategic thinking and the ability to lead enterprise-wide technology transformations that drive business value.',
                    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop'
                  },
                  {
                    title: 'Registered Agile Leader@Scale',
                    shortDesc: 'Master frameworks for scaling agile across organizations, ensuring alignment and sustainable delivery.',
                    fullDesc: 'Registered Agile Leader@Scale certification demonstrates mastery of frameworks for scaling agile methodologies across large organizations. This credential validates expertise in creating alignment between teams, departments, and executive leadership while maintaining agile principles. Leaders with this certification can effectively manage complex transformations, balance autonomy with coordination, and ensure sustainable delivery at scale. The program covers SAFe (Scaled Agile Framework), LeSS (Large-Scale Scrum), and other enterprise agile frameworks, providing practical tools for leading transformation in mid-market and enterprise organizations.',
                    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop'
                  },
                  {
                    title: 'Certified Change Management Professional (CCMP)',
                    shortDesc: 'Demonstrated ability to lead organizational change by aligning stakeholders, managing resistance, and ensuring sustainable adoption.',
                    fullDesc: 'The Certified Change Management Professional (CCMP) credential is awarded by the Association of Change Management Professionals (ACMP) and demonstrates mastery of the ACMP Standard for Change Management. This certification validates expertise in all aspects of organizational change, from initial assessment through sustainment. CCMP-certified professionals excel at stakeholder alignment, resistance management, communication planning, and creating sustainable change. This credential is particularly valuable for technology transformations, where technical success depends on organizational adoption and behavioral change.',
                    image: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop'
                  }
                ]
                const credential = credentials[selectedCredential]
                return (
                  <>
                    <div className="relative h-64 md:h-80 rounded-t-3xl overflow-hidden">
                      <div 
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${credential.image})` }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/60 to-transparent"></div>
                      </div>
                      <div className="absolute bottom-8 left-8 right-8">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">{credential.title}</h2>
                        <div className="inline-block px-4 py-2 rounded-full bg-primary-600/80 backdrop-blur-sm text-white text-sm font-semibold">
                          Credential
                        </div>
                      </div>
                      <button
                        onClick={() => setSelectedCredential(null)}
                        className="absolute top-6 right-6 text-white hover:text-primary-300 transition-colors bg-black/20 backdrop-blur-sm rounded-full p-2"
                        aria-label="Close"
                      >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                    <div className="p-8 md:p-12 space-y-6">
                      <div>
                        <h3 className="text-xl font-semibold text-navy-900 mb-3">Overview</h3>
                        <p className="text-lg text-navy-700 leading-relaxed">{credential.shortDesc}</p>
                      </div>
                      <div className="border-t border-navy-200 pt-6">
                        <h3 className="text-xl font-semibold text-navy-900 mb-3">Detailed Information</h3>
                        <p className="text-lg text-navy-700 leading-relaxed">{credential.fullDesc}</p>
                      </div>
                      <div className="mt-10 pt-8 border-t border-navy-200">
                        <button onClick={() => setSelectedCredential(null)} className="btn-outline">Close</button>
                      </div>
                    </div>
                  </>
                )
              })()}
            </div>
          </div>
        )}

        {/* Case Study Detail Modal */}
        {selectedCaseStudy !== null && (
          <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedCaseStudy(null)}
          >
            <div 
              className="bg-white rounded-3xl max-w-5xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {(() => {
                const caseStudies = [
                  {
                    title: 'National Dental Insurance Network',
                    category: 'Enterprise Transformation',
                    challenge: 'The organization faced declining market share and operational inefficiencies due to fragmented technology systems and outdated processes.',
                    solution: 'Led a comprehensive digital transformation initiative that modernized core platforms, implemented AI-powered customer service, and streamlined operations across 12 regional offices.',
                    results: 'Achieved 35% reduction in operational costs, 40% improvement in customer satisfaction scores, and 25% increase in market share within 18 months.',
                    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop'
                  },
                  {
                    title: 'Major U.S. Health Insurer',
                    category: 'Open Enrollment Platform Rescue',
                    challenge: 'Critical open enrollment platform was failing under load, putting annual enrollment at risk and threatening regulatory compliance.',
                    solution: 'Rapid assessment and recovery plan executed within 72 hours. Implemented scalable architecture, optimized database queries, and established monitoring protocols.',
                    results: 'Platform successfully handled 2.3 million enrollments without incident, maintained 99.9% uptime, and ensured full regulatory compliance.',
                    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop'
                  },
                  {
                    title: 'Fortune 500 Retail & Manufacturing',
                    category: 'Platform Modernization',
                    challenge: 'Legacy systems were preventing digital innovation and creating operational bottlenecks across supply chain and e-commerce operations.',
                    solution: 'Designed and executed phased platform modernization strategy, migrating from monolithic systems to cloud-native microservices architecture.',
                    results: 'Reduced time-to-market for new features by 60%, improved system reliability by 45%, and enabled $50M in new revenue streams through enhanced digital capabilities.',
                    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop'
                  }
                ]
                const caseStudy = caseStudies[selectedCaseStudy]
                return (
                  <>
                    <div className="relative h-64 md:h-80 rounded-t-3xl overflow-hidden">
                      <div 
                        className="absolute inset-0 bg-cover bg-center"
                        style={{ backgroundImage: `url(${caseStudy.image})` }}
                      >
                        <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/60 to-transparent"></div>
                      </div>
                      <div className="absolute bottom-8 left-8 right-8">
                        <div className="inline-block px-4 py-2 rounded-full bg-primary-600/80 backdrop-blur-sm text-white text-sm font-semibold mb-3">
                          {caseStudy.category}
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-2">{caseStudy.title}</h2>
                      </div>
                      <button
                        onClick={() => setSelectedCaseStudy(null)}
                        className="absolute top-6 right-6 text-white hover:text-primary-300 transition-colors bg-black/20 backdrop-blur-sm rounded-full p-2"
                        aria-label="Close"
                      >
                        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </div>
                    <div className="p-8 md:p-12 space-y-8">
                      <div>
                        <h3 className="text-2xl font-bold text-navy-900 mb-4">The Challenge</h3>
                        <p className="text-lg text-navy-700 leading-relaxed">{caseStudy.challenge}</p>
                      </div>
                      <div className="border-t border-navy-200 pt-6">
                        <h3 className="text-2xl font-bold text-navy-900 mb-4">Our Solution</h3>
                        <p className="text-lg text-navy-700 leading-relaxed">{caseStudy.solution}</p>
                      </div>
                      <div className="border-t border-navy-200 pt-6">
                        <h3 className="text-2xl font-bold text-navy-900 mb-4">Results</h3>
                        <p className="text-lg text-navy-700 leading-relaxed font-semibold">{caseStudy.results}</p>
                      </div>
                      <div className="mt-10 pt-8 border-t border-navy-200">
                        <button onClick={() => setSelectedCaseStudy(null)} className="btn-outline">Close</button>
                      </div>
                    </div>
                  </>
                )
              })()}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

