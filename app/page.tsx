import Hero from '@/components/Hero'
import ServicesOverview from '@/components/ServicesOverview'
import About from '@/components/About'
import AdvisoryTeam from '@/components/AdvisoryTeam'
import TransformationAssessment from '@/components/TransformationAssessment'
import ValueDriverSurvey from '@/components/ValueDriverSurvey'
import CTASection from '@/components/CTASection'

export default function Home() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <ValueDriverSurvey />
      <TransformationAssessment />
      <About />
      <AdvisoryTeam />
      <CTASection />
    </>
  )
}

