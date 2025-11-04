'use client'

import Link from 'next/link'

export default function CTASection() {
  return (
    <section id="contact" className="relative min-h-[80vh] flex items-center overflow-hidden">
      {/* Full-bleed background */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: 'url(https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop)',
        }}
      >
        <div className="absolute inset-0 gradient-overlay"></div>
      </div>
      
      {/* Content */}
      <div className="section-container relative z-10 py-20">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl md:text-7xl font-bold mb-6 text-white text-balance leading-tight">
              Ready to Transform
              <br />
              <span className="gradient-text bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent">
                Your Organization?
              </span>
            </h2>
            <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
              Let's start with a strategic conversation about your priorities, your current state, 
              and the path to measurable transformation.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-20">
              <Link href="/#value-survey" className="btn-primary group">
                Discover Your Priorities
                <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
              <Link href="/#transformation-assessment" className="btn-secondary">
                Assess Your Readiness
              </Link>
            </div>
          </div>

          {/* Feature cards with better design */}
          <div className="grid md:grid-cols-3 gap-8">
            <Link href="/#value-survey" className="card-feature group cursor-pointer">
              <div className="w-12 h-12 rounded-xl bg-primary-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3 text-navy-900 group-hover:text-primary-600 transition-colors">Quick Assessment</h3>
              <p className="text-navy-600 leading-relaxed">
                Understand your organizational readiness and strategic priorities through our data-driven assessment framework—delivered in minutes, not weeks.
              </p>
            </Link>
            
            <Link href="/#transformation-assessment" className="card-feature group cursor-pointer">
              <div className="w-12 h-12 rounded-xl bg-primary-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3 text-navy-900 group-hover:text-primary-600 transition-colors">Strategic Consultation</h3>
              <p className="text-navy-600 leading-relaxed">
                Engage in a deep-dive conversation tailored to your unique challenges, opportunities, and transformation roadmap.
              </p>
            </Link>
            
            <Link href="/#about" className="card-feature group cursor-pointer">
              <div className="w-12 h-12 rounded-xl bg-primary-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-3 text-navy-900 group-hover:text-primary-600 transition-colors">Proven Results</h3>
              <p className="text-navy-600 leading-relaxed">
                See measurable impact within 90 days. Our approach delivers quick wins that build momentum and validate ROI before scaling.
              </p>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

