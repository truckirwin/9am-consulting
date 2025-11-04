'use client'

import { useState } from 'react'

const questions = [
  {
    id: 1,
    question: 'What is your primary concern right now?',
    options: [
      { id: 'a', text: 'We have stalled initiatives that need to get back on track', services: ['Restart Stalled Initiatives'] },
      { id: 'b', text: 'We need to understand where we are before we start', services: ['Assess Readiness', 'Develop Transformation Roadmap'] },
      { id: 'c', text: 'We want to prioritize which initiatives to tackle first', services: ['Prioritize Use Cases', 'Assess Readiness'] },
      { id: 'd', text: 'We need help implementing AI solutions securely', services: ['AI Security Implementation', 'Fortify AI Governance'] }
    ]
  },
  {
    id: 2,
    question: 'What is your biggest challenge?',
    options: [
      { id: 'a', text: 'Getting buy-in from stakeholders and teams', services: ['Change Management Excellence', 'Assess Readiness'] },
      { id: 'b', text: 'Understanding what AI can actually do for us', services: ['Prioritize Use Cases', 'Assess Readiness'] },
      { id: 'c', text: 'Ensuring security and compliance', services: ['AI Security Implementation', 'Fortify AI Governance'] },
      { id: 'd', text: 'Building internal capabilities', services: ['Build Internal Capability', 'Change Management Excellence'] }
    ]
  },
  {
    id: 3,
    question: 'What outcome matters most?',
    options: [
      { id: 'a', text: 'Quick wins to demonstrate value', services: ['Prioritize Use Cases', 'Augment Team Productivity'] },
      { id: 'b', text: 'Long-term sustainable transformation', services: ['Build Internal Capability', 'Develop Transformation Roadmap'] },
      { id: 'c', text: 'Improving customer experience', services: ['Enhance Customer Experience', 'Prioritize Use Cases'] },
      { id: 'd', text: 'Reducing risk and ensuring compliance', services: ['Fortify AI Governance', 'AI Security Implementation'] }
    ]
  }
]

export default function TransformationAssessment() {
  const [isOpen, setIsOpen] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<string[]>([])
  const [showResults, setShowResults] = useState(false)

  const handleAnswer = (optionId: string) => {
    const newAnswers = [...answers, optionId]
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

  const getRecommendedServices = () => {
    const serviceCount: Record<string, number> = {}
    
    answers.forEach((answerId, qIndex) => {
      const option = questions[qIndex].options.find(opt => opt.id === answerId)
      option?.services.forEach(service => {
        serviceCount[service] = (serviceCount[service] || 0) + 1
      })
    })
    
    return Object.entries(serviceCount)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 3)
      .map(([service]) => service)
  }

  if (!isOpen && !showResults) {
    return (
      <section id="transformation-assessment" className="section-padding bg-gradient-to-b from-navy-50 to-white">
        <div className="section-container">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-block px-4 py-2 rounded-full bg-primary-100 text-primary-700 text-sm font-semibold mb-6">
              Quick Assessment
            </div>
            <h2 className="text-5xl md:text-7xl font-bold mb-6 text-balance">
              Find the Right
              <br />
              <span className="gradient-text">Support for You</span>
            </h2>
            <p className="text-xl md:text-2xl text-navy-700 mb-12 max-w-3xl mx-auto leading-relaxed font-light">
              Answer three strategic questions to discover which services best match your current situation, 
              challenges, and desired outcomes.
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
            <p className="text-sm text-navy-600">(we do not retain or share your input)</p>
          </div>
        </div>
      </section>
    )
  }

  if (showResults) {
    const recommendedServices = getRecommendedServices()
    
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
                Assessment Complete
              </div>
              <h2 className="text-4xl md:text-5xl font-bold mb-4 text-navy-900">Your Recommended Services</h2>
              <p className="text-lg text-navy-700 leading-relaxed">
                Based on your responses, here are the services that best match your current situation and will help you achieve your transformation goals.
              </p>
            </div>

            <div className="mb-10">
              <h3 className="text-2xl font-bold mb-6 text-navy-900">Recommended Services:</h3>
              <ul className="space-y-4">
                {recommendedServices.map((service, index) => (
                  <li key={index} className="flex items-start">
                    <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-primary-600 flex items-center justify-center mr-4 mt-1">
                      <span className="text-white font-bold text-sm">{index + 1}</span>
                    </div>
                    <div className="flex-1">
                      <h4 className="text-xl font-semibold text-navy-900 mb-1">{service}</h4>
                      <p className="text-navy-600">
                        This service aligns with your priorities and will help address your key challenges.
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-navy-200 pt-8">
              <div className="bg-navy-50 rounded-2xl p-6 mb-6">
                <h3 className="text-xl font-bold mb-4 text-navy-900">Ready to Move Forward?</h3>
                <p className="text-navy-700 mb-6 leading-relaxed">
                  Let's discuss how these services can be tailored to your specific needs and create a customized plan for your transformation journey.
                </p>
                <a 
                  href="mailto:contact@9amconsulting.com?subject=Transformation Assessment Results&body=I completed the Transformation Assessment and would like to discuss next steps."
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
                  Take Assessment Again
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
              onClick={() => handleAnswer(option.id)}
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

