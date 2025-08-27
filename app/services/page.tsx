import { Metadata } from 'next'
import { ServicesHero } from '@/components/sections/services-hero'
import { ServicesList } from '@/components/sections/services-list'
import { ServiceCategories } from '@/components/sections/service-categories'
import { PricingSection } from '@/components/sections/pricing-section'
import { ProcessSection } from '@/components/sections/process-section'

export const metadata: Metadata = {
  title: 'Our Services - AJC Bespoke Carpentry',
  description: 'Explore our comprehensive range of bespoke carpentry services including fitted wardrobes, alcove units, kitchens, custom woodwork, and joinery solutions.',
  openGraph: {
    title: 'Our Services - AJC Bespoke Carpentry',
    description: 'Explore our comprehensive range of bespoke carpentry services including fitted wardrobes, alcove units, kitchens, custom woodwork, and joinery solutions.',
  },
}

export default function ServicesPage() {
  return (
    <>
      <ServicesHero />
      <ServiceCategories />
      <ServicesList />
      <ProcessSection />
      <PricingSection />
    </>
  )
}
