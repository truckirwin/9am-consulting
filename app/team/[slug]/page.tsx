import { notFound } from 'next/navigation'
import Link from 'next/link'

const teamMembers = [
  {
    slug: 'roy-anderson',
    name: 'Roy Anderson',
    role: 'Principal & Founder',
    expertise: ['AI Strategy', 'Digital Transformation', 'Change Management'],
    credentials: [
      'Kellogg Chief Digital Officer Program',
      'Registered Agile Leader@Scale',
      'Certified Change Management Professional (CCMP)'
    ],
    background: '20+ years helping Fortune 500 companies transform. Specializes in bridging leadership vision with frontline execution.',
    fullBio: `Roy Anderson brings over two decades of experience leading digital transformation initiatives for Fortune 500 companies. His career began in technology consulting at Accenture, where he spent eight years working with enterprise clients on large-scale system implementations and organizational change programs.

After earning his MBA from Northwestern's Kellogg School of Management, Roy joined Microsoft's enterprise services division, where he led digital transformation engagements for clients across retail, manufacturing, and healthcare sectors. His work at Microsoft focused on helping organizations adopt cloud technologies while managing the complex organizational changes required for success.

Roy's approach to transformation was shaped during his tenure at adidas, where he served as a senior transformation advisor. There, he helped the global sportswear company navigate the shift from traditional retail to digital-first commerce, working closely with both C-suite executives and frontline teams to ensure alignment and adoption.

His expertise in change management led to his certification as a CCMP (Certified Change Management Professional) and his role as a Registered Agile Leader@Scale. These credentials reflect his deep understanding of how to scale agile methodologies across large organizations while maintaining alignment with business objectives.

Before founding 9AM Consulting, Roy served as a principal consultant at Deloitte, where he led transformation initiatives for clients including Home Depot, Intel, and Blue Cross. His ability to bridge the gap between strategic vision and practical execution made him a trusted advisor to leadership teams navigating complex technology transformations.

Roy founded 9AM Consulting to bring enterprise-grade transformation expertise to mid-market companies—organizations that need sophisticated solutions but may not have the internal resources to navigate AI and technology adoption alone. His focus on measurable ROI, quick wins, and sustainable change has helped numerous mid-market leaders compete more effectively in the digital age.

Outside of consulting, Roy is an active contributor to industry thought leadership, having published articles on digital transformation, AI adoption strategies, and change management. He speaks regularly at industry conferences and serves as an advisor to several technology startups.`,
    careerHighlights: [
      'Led digital transformation for $50B+ Fortune 500 retailer, resulting in 30% e-commerce growth',
      'Rescued failing open enrollment platform for major health insurer, handling 2.3M enrollments successfully',
      'Designed and executed AI strategy for national insurance network, achieving 35% operational cost reduction',
      'Authored change management framework adopted by 15+ enterprise organizations',
      'Mentored 50+ transformation leaders across Fortune 500 companies'
    ],
    thumbnailImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=400&h=400&auto=format&fit=crop&crop=face',
    detailImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1200&h=600&auto=format&fit=crop'
  },
  {
    slug: 'patricia-winslow',
    name: 'Patricia Winslow',
    role: 'AI Security & Compliance Specialist',
    expertise: ['AI Security', 'Data Privacy', 'Compliance', 'Risk Management'],
    credentials: [
      'CISSP Certified',
      'AI Security Frameworks',
      'GDPR/CCPA Compliance'
    ],
    background: 'Expert in securing AI systems, protecting sensitive data, and ensuring regulatory compliance for mid-market organizations.',
    fullBio: `Patricia Winslow is a recognized authority in AI security and regulatory compliance, with over 18 years of experience protecting sensitive data and systems. Her career began with a Ph.D. in Computer Science from Stanford University, where her dissertation on secure machine learning systems and research on adversarial attacks has been cited in over 200 academic papers. After completing her doctorate, she spent six years at the National Security Agency (NSA) as a cybersecurity researcher, developing advanced threat detection systems and working on classified infrastructure protection projects that gave her deep insight into sophisticated attack vectors and defense-in-depth architectures.

Transitioning to the private sector, Patricia joined Palantir Technologies as a Senior Security Architect, designing security frameworks for AI systems processing sensitive government and enterprise data. She created novel approaches to model security, data lineage tracking, and privacy-preserving machine learning. Her expertise in regulatory compliance was further developed as Chief Security Officer at a healthcare technology startup, where she navigated HIPAA, GDPR, and emerging AI regulations, developing compliance frameworks that enabled scale while maintaining the highest security standards.

Most recently, Patricia served as a principal security consultant at a boutique cybersecurity firm, advising mid-market companies in healthcare, financial services, and manufacturing on AI security strategies. Her practical approach balances robust protection with business agility, helping numerous organizations safely adopt AI technologies. She holds a CISSP certification, speaks frequently at security conferences including RSA, Black Hat, and OWASP, and has served on advisory boards for AI security startups while contributing to industry security standards.

At 9AM Consulting, Patricia helps mid-market organizations implement AI security frameworks that protect sensitive data, ensure regulatory compliance, and build stakeholder trust while enabling innovation and business growth.`,
    careerHighlights: [
      'Designed security architecture protecting AI systems processing 10M+ patient records in compliance with HIPAA',
      'Led GDPR compliance initiative for European fintech, enabling expansion into 12 new markets',
      'Developed AI security framework adopted by 3 major healthcare systems',
      'Identified and mitigated critical vulnerabilities in production ML systems, preventing potential $50M+ breach',
      'Authored industry best practices guide for AI security in regulated industries'
    ],
    thumbnailImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=400&h=400&auto=format&fit=crop&crop=face',
    detailImage: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=1200&h=600&auto=format&fit=crop'
  },
  {
    slug: 'marcus-thorne',
    name: 'Marcus Thorne',
    role: 'Organizational Transformation Specialist',
    expertise: ['Change Management', 'Organizational Development', 'Stakeholder Engagement'],
    credentials: [
      'Prosci Certified',
      'Organizational Psychology',
      'Leadership Development'
    ],
    background: 'Specializes in creating sustainable organizational change, managing resistance, and building internal capabilities for long-term success.',
    fullBio: `Marcus Thorne brings 22 years of experience in organizational transformation, specializing in helping companies navigate major change initiatives while maintaining productivity and employee engagement. His journey began with a Master's degree in Industrial and Organizational Psychology from the University of Michigan, which provides the foundation for his pragmatic approach to change management. Early in his career, Marcus worked as an internal change management consultant at General Electric, supporting transformation initiatives across multiple business units and learning to manage change at scale while maintaining clarity of purpose and stakeholder alignment.

After GE, Marcus spent seven years at McKinsey & Company, leading organizational transformation engagements for clients in technology, financial services, and professional services, focusing on restructuring operations, adopting new technologies, and building capabilities for sustained performance improvement. His expertise was further developed during his tenure at Salesforce as VP of Organizational Development, where he designed and executed change management strategies for major platform implementations, acquisitions, and restructuring initiatives. His ability to bridge technical implementation with human adoption was critical to Salesforce's rapid growth.

Most recently, Marcus was a partner at a boutique change management consultancy, working exclusively with mid-market companies. His focus on practical, sustainable change—rather than theoretical frameworks—has helped numerous organizations successfully navigate digital transformation, M&A integration, and operational restructuring. He is Prosci-certified in change management, holds advanced certifications in organizational psychology and leadership development, and has authored several white papers on change management best practices while speaking at industry conferences including Prosci's Change Management Summit and ATD.

His approach to change management is characterized by deep empathy, clear communication, and a focus on building internal champions who can sustain change long after external support ends. At 9AM Consulting, Marcus helps mid-market leaders create change strategies that minimize disruption while maximizing adoption and long-term value realization.`,
    careerHighlights: [
      'Led change management for Salesforce\'s $15B acquisition of Tableau, ensuring 98% employee retention',
      'Designed organizational transformation strategy for 5,000-person technology company, resulting in 40% productivity improvement',
      'Developed change management playbook adopted by 25+ mid-market companies for digital transformation',
      'Reduced change-related resistance by 60% through innovative stakeholder engagement strategies',
      'Built internal change management capability for Fortune 500 retailer, reducing external consulting dependency by 70%'
    ],
    thumbnailImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&h=400&auto=format&fit=crop&crop=face',
    detailImage: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=1200&h=600&auto=format&fit=crop'
  },
  {
    slug: 'david-kravitz',
    name: 'David Kravitz',
    role: 'Emergent Technology Specialist',
    expertise: ['AI Implementation', 'Cloud Architecture', 'Platform Modernization'],
    credentials: [
      'Cloud Architecture Certifications',
      'AI/ML Engineering',
      'Enterprise Architecture'
    ],
    background: 'Focuses on practical technology implementation, platform modernization, and helping organizations adopt cutting-edge technologies safely.',
    fullBio: `David Kravitz is a technology strategist and architect with 19 years of experience helping organizations adopt and implement emerging technologies. His career spans from early-stage startups to Fortune 500 enterprises, always with a focus on practical, business-value-driven technology solutions. He began as a software engineer at a Silicon Valley startup during the dot-com era, learning to build scalable systems under resource constraints, which instilled the importance of pragmatic technology choices and building systems that evolve with business needs.

After earning his Computer Science degree from UC Berkeley, David joined Amazon Web Services (AWS) during its early years, helping define cloud architecture best practices and designing reference architectures for enterprise customers migrating to the cloud. This gave him deep expertise in cloud-native design patterns and migration strategies. His AI and machine learning expertise was developed during five years at Google as a Senior Solutions Architect in the Google Cloud AI/ML division, where he worked with enterprise customers to design and implement AI solutions across retail, manufacturing, and financial services, translating business requirements into technical architectures while managing complexity and risk.

Before joining 9AM Consulting, David served as Chief Technology Officer at a mid-market SaaS company, leading a complete platform modernization initiative that migrated from a monolithic architecture to a cloud-native microservices platform, enabling 10x growth in customer capacity while reducing infrastructure costs by 40%. He has also consulted independently for numerous mid-market companies, helping them navigate platform modernization, AI adoption, and cloud migration with a practical approach focused on incremental progress and measurable ROI.

David holds multiple cloud architecture certifications (AWS, Azure, GCP), is a frequent contributor to technology blogs and industry publications, and has spoken at conferences including AWS re:Invent and Google Cloud Next. At 9AM Consulting, he helps mid-market organizations make informed technology decisions, implement AI solutions safely, and modernize their technology platforms in ways that drive business value rather than create technical debt, ensuring technology investments deliver measurable returns.`,
    careerHighlights: [
      'Led cloud migration for $200M SaaS company, reducing infrastructure costs by 40% while enabling 10x scale',
      'Designed AI recommendation engine for retail client, resulting in 25% increase in online conversion rates',
      'Architected platform modernization for manufacturing company, reducing time-to-market for new features by 60%',
      'Implemented ML-powered predictive maintenance system, reducing equipment downtime by 35% for industrial client',
      'Mentored 30+ technology leaders on cloud architecture and AI implementation best practices'
    ],
    thumbnailImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=400&h=400&auto=format&fit=crop&crop=face',
    detailImage: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1200&h=600&auto=format&fit=crop'
  }
]

export default function TeamMemberPage({ params }: { params: { slug: string } }) {
  const member = teamMembers.find(m => m.slug === params.slug)
  
  if (!member) {
    notFound()
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="section-container section-padding">
        <Link href="/#team" className="text-primary-600 hover:text-primary-700 mb-8 inline-flex items-center">
          <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          Back to Advisory Team
        </Link>
        
        <div className="max-w-5xl">
          <div className="relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden mb-12 shadow-2xl bg-gray-200">
            <div 
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url(${member.detailImage || 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=1200&h=600&auto=format&fit=crop'})`,
              }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-navy-900/90 via-navy-900/50 to-transparent"></div>
            </div>
            <div className="absolute bottom-8 left-8 right-8">
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-2">{member.name}</h1>
              <p className="text-xl text-primary-300 font-semibold">{member.role}</p>
            </div>
          </div>
          
          <div className="space-y-10">
            {member.fullBio && (
              <div>
                <h2 className="text-3xl font-bold mb-6 text-navy-900">Career History</h2>
                <div className="prose prose-lg max-w-none">
                  {member.fullBio.split('\n\n').map((paragraph, idx) => (
                    <p key={idx} className="text-lg text-navy-700 leading-relaxed mb-4">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>
            )}

            {member.careerHighlights && member.careerHighlights.length > 0 && (
              <div className="border-t border-navy-200 pt-8">
                <h2 className="text-3xl font-bold mb-6 text-navy-900">Career Highlights</h2>
                <ul className="space-y-4">
                  {member.careerHighlights.map((highlight, idx) => (
                    <li key={idx} className="flex items-start">
                      <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center mr-4 mt-1">
                        <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                      </div>
                      <p className="text-lg text-navy-700 leading-relaxed pt-1">{highlight}</p>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            
            <div className="border-t border-navy-200 pt-8">
              <h2 className="text-3xl font-bold mb-6 text-navy-900">Areas of Expertise</h2>
              <div className="flex flex-wrap gap-3">
                {member.expertise.map((area, idx) => (
                  <span key={idx} className="px-4 py-2 bg-primary-100 text-primary-600 rounded-full text-sm font-medium">
                    {area}
                  </span>
                ))}
              </div>
            </div>
            
            <div className="border-t border-navy-200 pt-8">
              <h2 className="text-3xl font-bold mb-6 text-navy-900">Credentials</h2>
              <ul className="space-y-4">
                {member.credentials.map((cred, idx) => (
                  <li key={idx} className="flex items-start">
                    <svg className="w-6 h-6 text-primary-600 mr-3 mt-1 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                    </svg>
                    <span className="text-lg text-navy-700 pt-1">{cred}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          
          <div className="border-t border-navy-200 pt-12 mt-12">
            <Link href="/#contact" className="btn-primary">
              Get in Touch
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

