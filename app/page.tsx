import { Metadata } from 'next'
import { HeroSection } from '@/components/sections/hero-section'
import { ServicesOverview } from '@/components/sections/services-overview'
import { TestimonialsSection } from '@/components/sections/testimonials-section'
import { ContactCTA } from '@/components/sections/contact-cta'
import { FeaturesSection } from '@/components/sections/features-section'

export const metadata: Metadata = {
  title: 'AJC Bespoke Carpentry - Custom Woodwork & Joinery Services',
  description: 'Professional bespoke carpentry services including fitted wardrobes, alcove units, kitchens, and custom woodwork. Quality craftsmanship in London and surrounding areas.',
  openGraph: {
    title: 'AJC Bespoke Carpentry - Custom Woodwork & Joinery Services',
    description: 'Professional bespoke carpentry services including fitted wardrobes, alcove units, kitchens, and custom woodwork. Quality craftsmanship in London and surrounding areas.',
  },
}

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <FeaturesSection />
      <ServicesOverview />
      <TestimonialsSection />
      <ContactCTA />
    </>
  )
}
