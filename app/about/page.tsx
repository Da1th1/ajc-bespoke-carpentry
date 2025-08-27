import { Metadata } from 'next'
import { AboutHero } from '@/components/sections/about-hero'
import { CompanyValues } from '@/components/sections/company-values'
import { TeamSection } from '@/components/sections/team-section'
import { HistorySection } from '@/components/sections/history-section'

export const metadata: Metadata = {
  title: 'About AJC Bespoke Carpentry',
  description: 'Learn about AJC Bespoke Carpentry, our team of skilled craftsmen, company values, and commitment to quality woodwork and joinery services.',
  openGraph: {
    title: 'About AJC Bespoke Carpentry',
    description: 'Learn about AJC Bespoke Carpentry, our team of skilled craftsmen, company values, and commitment to quality woodwork and joinery services.',
  },
}

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <HistorySection />
      <CompanyValues />
      <TeamSection />
    </>
  )
}
