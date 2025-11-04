'use client'

import { useState } from 'react'
import Link from 'next/link'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <nav className="bg-white/95 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-navy-100">
      <div className="section-container">
        <div className="flex justify-between items-center h-20">
          <Link href="/" className="text-2xl font-bold gradient-text tracking-tight">
            9AM Consulting
          </Link>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link href="/#services" className="text-navy-700 hover:text-primary-600 transition-colors font-medium">
              Services
            </Link>
            <Link href="/#about" className="text-navy-700 hover:text-primary-600 transition-colors font-medium">
              About
            </Link>
            <Link href="/#team" className="text-navy-700 hover:text-primary-600 transition-colors font-medium">
              Advisory Team
            </Link>
            <Link href="/#contact" className="btn-primary">
              Get Started
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-navy-700"
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              {isOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 space-y-4">
            <Link href="/#services" className="block text-navy-700 hover:text-primary-600" onClick={() => setIsOpen(false)}>
              Services
            </Link>
            <Link href="/#about" className="block text-navy-700 hover:text-primary-600" onClick={() => setIsOpen(false)}>
              About
            </Link>
            <Link href="/#team" className="block text-navy-700 hover:text-primary-600" onClick={() => setIsOpen(false)}>
              Advisory Team
            </Link>
            <Link href="/#contact" className="block text-navy-700 hover:text-primary-600" onClick={() => setIsOpen(false)}>
              Contact
            </Link>
          </div>
        )}
      </div>
    </nav>
  )
}

