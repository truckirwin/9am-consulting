'use client'

import { useState } from 'react'

const questions = [
  {
    id: 1,
    question: 'What typically wins you new customers?',
    options: [
      { id: 1, text: 'Fast delivery when timing matters', value: 'speed' },
      { id: 2, text: 'Tailoring solutions to their situation', value: 'customization' },
      { id: 3, text: 'Referrals from established relationships', value: 'relationships' },
      { id: 4, text: 'Consistent, reliable delivery every time', value: 'reliability' },
      { id: 5, text: 'Unique expertise or technology', value: 'innovation' },
      { id: 6, text: 'Making the business case with projected ROI', value: 'roi' }
    ]
  },
  {
    id: 2,
    question: 'When customers refer you, what do they most often cite?',
    options: [
      { id: 1, text: 'Incredibly responsive and fast', value: 'speed' },
      { id: 2, text: 'Deeply understand our needs and deliver on them', value: 'customization' },
      { id: 3, text: 'Bring innovative solutions and fresh thinking', value: 'innovation' },
      { id: 4, text: 'You can count on them to never let you down', value: 'reliability' },
      { id: 5, text: 'True partners invested in our success', value: 'relationships' },
      { id: 6, text: 'Deliver measurable impact and real value', value: 'roi' }
    ]
  },
  {
    id: 3,
    question: 'What operational strength creates the most customer value?',
    options: [
      { id: 1, text: 'Speed of execution and delivery', value: 'speed' },
      { id: 2, text: 'Tailored approach to their specific needs', value: 'customization' },
      { id: 3, text: 'Deep understanding of their business', value: 'relationships' },
      { id: 4, text: 'Reliable processes and systems', value: 'reliability' },
      { id: 5, text: 'Specialized expertise and capabilities', value: 'innovation' },
      { id: 6, text: 'Measurable results they can see', value: 'roi' }
    ]
  },
  {
    id: 4,
    question: 'How do you first learn about shifting customer needs?',
    options: [
      { id: 1, text: 'Tracking data and metrics to identify patterns', value: 'roi' },
      { id: 2, text: 'Regular conversations and ongoing check-ins', value: 'relationships' },
      { id: 3, text: 'Monitoring market innovation and emerging trends', value: 'innovation' },
      { id: 4, text: 'Testing ideas quickly and learning as we go', value: 'speed' },
      { id: 5, text: 'Analyzing historical cycles and past behavior', value: 'reliability' },
      { id: 6, text: 'Responding directly to what customers ask', value: 'customization' }
    ]
  },
  {
    id: 5,
    question: 'When your market shifts, what helps you adapt?',
    options: [
      { id: 1, text: 'Speed and agility to pivot quickly', value: 'speed' },
      { id: 2, text: 'Client relationships that guide our direction', value: 'relationships' },
      { id: 3, text: 'Leading change rather than reacting to it', value: 'innovation' },
      { id: 4, text: 'Flexibility to adjust how we work and deliver', value: 'customization' },
      { id: 5, text: 'Demonstrating ROI even as the market shifts', value: 'roi' },
      { id: 6, text: 'Maintaining stability and reliability through change', value: 'reliability' }
    ]
  },
  {
    id: 6,
    question: 'When a key client requests something unexpected, how do you respond?',
    options: [
      { id: 1, text: 'Move fast to tackle the challenge immediately', value: 'speed' },
      { id: 2, text: 'Partner with them to co-create the solution', value: 'relationships' },
      { id: 3, text: 'Develop the capability to deliver it', value: 'innovation' },
      { id: 4, text: 'Adapt how we work to make it happen', value: 'customization' },
      { id: 5, text: 'Verify the numbers work before committing', value: 'roi' },
      { id: 6, text: 'We prefer to stay focused on our core strengths', value: 'reliability' }
    ]
  }
]

const valueDrivers = {
  speed: {
    name: 'Speed & Agility',
    description: 'Your organization excels at rapid execution and quick pivots. AI initiatives should focus on automation and acceleration.',
    recommendations: ['Prioritize Use Cases', 'Augment Team Productivity', 'Restart Stalled Initiatives']
  },
  customization: {
    name: 'Customization & Flexibility',
    description: 'Your strength lies in tailored solutions. AI should enhance your ability to personalize at scale.',
    recommendations: ['Enhance Customer Experience', 'Prioritize Use Cases', 'Build Internal Capability']
  },
  relationships: {
    name: 'Relationships & Trust',
    description: 'Deep relationships drive your success. AI should augment, not replace, human connections.',
    recommendations: ['Change Management Excellence', 'Assess Readiness', 'Build Internal Capability']
  },
  reliability: {
    name: 'Reliability & Consistency',
    description: 'Consistent delivery is your foundation. AI should strengthen your operational excellence.',
    recommendations: ['Develop Transformation Roadmap', 'Fortify AI Governance', 'AI Security Implementation']
  },
  innovation: {
    name: 'Innovation & Expertise',
    description: 'You lead through innovation. AI should amplify your competitive advantage.',
    recommendations: ['Prioritize Use Cases', 'Build Internal Capability', 'Enhance Customer Experience']
  },
  roi: {
    name: 'ROI & Measurable Impact',
    description: 'Measurable value drives your decisions. AI initiatives should have clear metrics and proven returns.',
    recommendations: ['Assess Readiness', 'Develop Transformation Roadmap', 'Prioritize Use Cases']
  }
}

export default function ValueDriverSurvey() {
  const [isOpen, setIsOpen] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<string[]>([])
  const [showResults, setShowResults] = useState(false)

  const handleAnswer = (value: string) => {
    const newAnswers = [...answers, value]
    setAnswers(newAnswers)
    
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setShowResults(true)
    }
  }

  const handleReset = () => {
    setCurrentQuestion(0)
    setAnswers([])
    setShowResults(false)
  }

  const calculateResults = () => {
    const scores: Record<string, number> = {}
    
    answers.forEach(value => {
      scores[value] = (scores[value] || 0) + 1
    })
    
    const sorted = Object.entries(scores)
      .sort(([, a], [, b]) => b - a)
    
    return sorted.map(([key]) => key)
  }

  if (!isOpen && !showResults) {
    return (
      <section id="value-survey" className="relative min-h-[70vh] flex items-center overflow-hidden">
        {/* Full-bleed background */}
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=2015&auto=format&fit=crop)',
          }}
        >
          <div className="absolute inset-0 gradient-overlay"></div>
        </div>
        
        <div className="section-container relative z-10 py-20">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block px-4 py-2 rounded-full bg-primary-500/20 backdrop-blur-sm border border-primary-400/30 text-primary-100 text-sm font-semibold mb-6">
              Strategic Assessment
            </div>
            <h2 className="text-5xl md:text-7xl font-bold mb-6 text-white text-balance">
              Avoid Hype & 
              <br />
              <span className="gradient-text bg-gradient-to-r from-primary-600 to-primary-700 bg-clip-text text-transparent">
                Wasteful Guesswork
              </span>
            </h2>
            <p className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
              These six strategic questions will help you identify the key focus areas and metrics 
              to elevate your organization with AI—delivered through our proven Value Driver framework.
            </p>
            <button
              onClick={() => setIsOpen(true)}
              className="btn-primary group text-lg px-12 py-5 mb-6"
            >
              Begin Assessment
              <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </button>
            <p className="text-sm text-white/60">(we do not retain or share your input)</p>
          </div>
        </div>
      </section>
    )
  }

  if (showResults) {
    const topDrivers = calculateResults()
    const primaryDriver = topDrivers[0]
    const driverInfo = valueDrivers[primaryDriver as keyof typeof valueDrivers]

    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative">
          <button
            onClick={() => {
              setIsOpen(false)
              handleReset()
            }}
            className="absolute top-6 right-6 text-navy-600 hover:text-navy-900 transition-colors z-10"
            aria-label="Close"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          
          <div className="p-8 md:p-12">
            <div className="mb-8">
              <div className="inline-block px-4 py-2 rounded-full bg-primary-100 text-primary-600 text-sm font-semibold mb-4">
                Survey Complete
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-navy-900">Your Value Drivers</h2>
              <p className="text-lg text-navy-700 leading-relaxed">
                Based on your responses, here's what drives value in your organization and how AI can amplify it.
              </p>
            </div>

            <div className="mb-8">
              <h3 className="text-2xl font-bold mb-4 text-navy-900">Primary Value Driver:</h3>
              <div className="bg-primary-50 border-l-4 border-primary-600 rounded-lg p-6 mb-6">
                <h4 className="text-2xl font-bold mb-3 text-navy-900">{driverInfo.name}</h4>
                <p className="text-lg text-navy-700 mb-6 leading-relaxed">{driverInfo.description}</p>
                
                <div>
                  <h5 className="font-semibold text-navy-900 mb-3">Recommended Services:</h5>
                  <ul className="space-y-3">
                    {driverInfo.recommendations.map((rec, idx) => (
                      <li key={idx} className="flex items-start">
                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-primary-600 flex items-center justify-center mr-3 mt-0.5">
                          <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <span className="text-navy-700 pt-0.5">{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {topDrivers.length > 1 && (
              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-4 text-navy-900">Additional Value Drivers:</h3>
                <ul className="space-y-3">
                  {topDrivers.slice(1, 3).map((driver) => {
                    const info = valueDrivers[driver as keyof typeof valueDrivers]
                    return (
                      <li key={driver} className="flex items-start">
                        <div className="flex-shrink-0 w-6 h-6 rounded-full bg-navy-200 flex items-center justify-center mr-3 mt-0.5">
                          <svg className="w-4 h-4 text-navy-600" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                          </svg>
                        </div>
                        <div>
                          <h5 className="font-semibold text-navy-900 mb-1">{info.name}</h5>
                          <p className="text-navy-600">{info.description}</p>
                        </div>
                      </li>
                    )
                  })}
                </ul>
              </div>
            )}

            <div className="border-t border-navy-200 pt-8">
              <div className="bg-navy-50 rounded-2xl p-6 mb-6">
                <h3 className="text-xl font-bold mb-4 text-navy-900">Ready to Move Forward?</h3>
                <p className="text-navy-700 mb-6 leading-relaxed">
                  Let's discuss how we can leverage these value drivers to accelerate your AI transformation and achieve measurable results.
                </p>
                <a 
                  href="mailto:contact@9amconsulting.com?subject=Value Driver Survey Results&body=I completed the Value Driver Survey and would like to discuss next steps."
                  className="btn-primary inline-flex items-center"
                >
                  Contact Us to Get Started
                  <svg className="ml-2 w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </a>
              </div>
              
              <div className="text-center">
                <button onClick={handleReset} className="text-navy-600 hover:text-primary-600 transition-colors">
                  Take Survey Again
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  const question = questions[currentQuestion]

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full p-8 relative">
        <button
          onClick={() => {
            setIsOpen(false)
            handleReset()
          }}
          className="absolute top-4 right-4 text-navy-600 hover:text-navy-900"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        <div className="mb-6">
          <div className="flex justify-center gap-2 mb-4">
            {questions.map((_, idx) => (
              <div
                key={idx}
                className={`w-3 h-3 rounded-full ${
                  idx === currentQuestion
                    ? 'bg-primary-500'
                    : idx < currentQuestion
                    ? 'bg-primary-300'
                    : 'bg-navy-200'
                }`}
              />
            ))}
          </div>
          <p className="text-sm text-navy-600 text-center">
            Question {currentQuestion + 1} of {questions.length}
          </p>
        </div>

        <h2 className="text-2xl font-bold mb-8 text-center">{question.question}</h2>

        <div className="space-y-4">
          {question.options.map((option) => (
            <button
              key={option.id}
              onClick={() => handleAnswer(option.value)}
              className="w-full text-left p-4 border-2 border-navy-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all"
            >
              {option.text}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

