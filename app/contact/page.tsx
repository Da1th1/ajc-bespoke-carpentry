import { Metadata } from 'next'
import { ContactHero } from '@/components/sections/contact-hero'
import { ContactForm } from '@/components/sections/contact-form'
import { ContactInfo } from '@/components/sections/contact-info'
import { LocationMap } from '@/components/sections/location-map'

export const metadata: Metadata = {
  title: 'Contact Us - AJC Bespoke Carpentry',
  description: 'Get in touch with AJC Bespoke Carpentry for quotes, consultations, and information about our bespoke carpentry and joinery services.',
  openGraph: {
    title: 'Contact Us - AJC Bespoke Carpentry',
    description: 'Get in touch with AJC Bespoke Carpentry for quotes, consultations, and information about our bespoke carpentry and joinery services.',
  },
}

export default function ContactPage() {
  return (
    <>
      <ContactHero />
      <div className="container mx-auto px-4 py-16">
        <div className="grid lg:grid-cols-2 gap-16">
          <ContactForm />
          <div className="space-y-8">
            <ContactInfo />
            <LocationMap />
          </div>
        </div>
      </div>
    </>
  )
}
