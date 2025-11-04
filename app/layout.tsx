import type { Metadata } from 'next'
import './globals.css'
import Navigation from '@/components/Navigation'
import Footer from '@/components/Footer'

export const metadata: Metadata = {
  title: '9AM Consulting | AI & Technology Transformation Advisory',
  description: 'Professional consultancy helping mid-market companies ($10-50M) adopt AI and emergent technologies with pragmatic solutions, security, and change management.',
  keywords: 'AI consulting, technology transformation, digital transformation, change management, AI security, mid-market consulting',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body>
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}

