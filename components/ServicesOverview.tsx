'use client'

import Link from 'next/link'

const serviceCategories = [
  {
    title: 'Align',
    subtitle: 'Establish Baseline & Priorities',
    description: 'Transform uncertainty into clarity. Build a comprehensive understanding of your current state, identify strategic priorities, and create a roadmap that aligns technology investments with business outcomes.',
    services: [
      'Assess Readiness',
      'Prioritize Use Cases',
      'Develop Transformation Roadmap'
    ],
    color: 'primary',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop',
    slug: 'align'
  },
  {
    title: 'Execute',
    subtitle: 'Deliver Measurable Value',
    description: 'Move from strategy to impact. Implement solutions that drive immediate, measurable results—with ROI validated within 90 days and momentum that compounds over time.',
    services: [
      'Restart Stalled Initiatives',
      'Enhance Customer Experience',
      'Augment Team Productivity',
      'AI Security Implementation'
    ],
    color: 'navy',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop',
    slug: 'execute'
  },
  {
    title: 'Optimize',
    subtitle: 'Ensure Sustainability',
    description: 'Build for the long term. Establish governance frameworks, develop internal capabilities, and create systems that sustain value realization well beyond the initial engagement.',
    services: [
      'Fortify AI Governance',
      'Build Internal Capability',
      'Change Management Excellence'
    ],
    color: 'primary',
    image: 'https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop',
    slug: 'optimize'
  }
]

export default function ServicesOverview() {
  return (
    <section id="services" className="section-padding bg-white">
      <div className="section-container">
        <div className="text-center mb-20">
          <div className="inline-block px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-semibold mb-6">
            Our Approach
          </div>
          <h2 className="text-5xl md:text-7xl font-bold mb-6 text-balance">
            Services That
            <br />
            <span className="gradient-text">Drive Transformation</span>
          </h2>
          <p className="text-xl md:text-2xl text-navy-700 max-w-3xl mx-auto leading-relaxed font-light">
            From strategic alignment to sustainable execution, we deliver end-to-end support 
            that transforms your organization's relationship with technology.
          </p>
        </div>

        <div className="space-y-24 mb-20">
          {serviceCategories.map((category, index) => {
            const isEven = index % 2 === 0
            return (
              <div key={index} className={`grid md:grid-cols-2 gap-12 items-center ${!isEven ? 'md:flex-row-reverse' : ''}`}>
                {/* Image Section */}
                <Link href={`/services#${category.slug}`} className={`relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden shadow-2xl group cursor-pointer ${!isEven ? 'md:order-2' : ''}`}>
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 group-hover:scale-105"
                    style={{
                      backgroundImage: `url(${category.image})`,
                    }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-900/80 via-navy-900/40 to-transparent"></div>
                  </div>
                  <div className="absolute bottom-8 left-8 right-8">
                    <div className={`inline-block px-4 py-2 rounded-full text-sm font-semibold mb-3 ${
                      category.color === 'primary' 
                        ? 'bg-primary-600 text-white' 
                        : 'bg-white text-navy-900'
                    }`}>
                      {category.title}
                    </div>
                    <h3 className="text-3xl md:text-4xl font-bold text-white mb-2 group-hover:text-primary-300 transition-colors">{category.subtitle}</h3>
                  </div>
                </Link>

                {/* Content Section */}
                <div className={`${!isEven ? 'md:order-1' : ''}`}>
                  <p className="text-xl text-navy-700 mb-8 leading-relaxed">
                    {category.description}
                  </p>
                  <ul className="space-y-4 mb-8">
                    {category.services.map((service, idx) => (
                      <Link key={idx} href="/services" className="flex items-start group cursor-pointer">
                        <div className="flex-shrink-0 w-10 h-10 rounded-xl bg-primary-600 flex items-center justify-center mr-4 group-hover:scale-110 transition-transform">
                          <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span className="text-lg text-navy-900 font-medium pt-2 group-hover:text-primary-600 transition-colors">{service}</span>
                      </Link>
                    ))}
                  </ul>
                  <Link href="/services" className="btn-outline group">
                    Learn More
                    <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                    </svg>
                  </Link>
                </div>
              </div>
            )
          })}
        </div>

        <div className="text-center">
          <Link href="/services" className="btn-primary group text-lg px-12 py-5">
            Explore All Services
            <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  )
}

