"use client"

import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'

const contactInfo = [
  {
    icon: Phone,
    title: 'Call Us',
    details: '+44 20 1234 5678',
    description: 'Available Mon-Fri, 8AM-6PM',
    href: 'tel:+442012345678'
  },
  {
    icon: Mail,
    title: 'Email Us',
    details: 'info@ajcbespokecarpentry.com',
    description: 'We respond within 24 hours',
    href: 'mailto:info@ajcbespokecarpentry.com'
  },
  {
    icon: MapPin,
    title: 'Visit Us',
    details: 'London, United Kingdom',
    description: 'Serving Greater London & surrounding areas',
    href: '#'
  },
  {
    icon: Clock,
    title: 'Business Hours',
    details: 'Monday - Friday',
    description: '8:00 AM - 6:00 PM',
    href: '#'
  }
]

export function ContactHero() {
  return (
    <section className="relative py-24 bg-gradient-to-br from-primary via-primary/90 to-secondary overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center text-white mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold mb-6"
          >
            Let's Start Your Project
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto leading-relaxed"
          >
            Ready to transform your space with bespoke carpentry? Get in touch with our team 
            for a free consultation and quote. We're here to bring your vision to life.
          </motion.p>
        </div>

        {/* Contact Information Grid */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {contactInfo.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.4 + index * 0.1 }}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center border border-white/20 hover:bg-white/20 transition-all duration-300 group"
            >
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <item.icon className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">
                {item.title}
              </h3>
              <div className="text-white/90 font-medium mb-2">
                {item.details}
              </div>
              <p className="text-white/80 text-sm mb-4">
                {item.description}
              </p>
              <a
                href={item.href}
                className="inline-flex items-center space-x-2 text-white hover:text-white/80 transition-colors duration-200 font-medium group-hover:underline"
              >
                <span>Contact</span>
              </a>
            </motion.div>
          ))}
        </motion.div>

        {/* Emergency Contact */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-12"
        >
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 border border-white/20 max-w-2xl mx-auto">
            <h3 className="text-2xl font-semibold text-white mb-4">
              Emergency Service Available
            </h3>
            <p className="text-white/90 mb-6">
              For urgent repairs or emergency situations, we offer 24/7 emergency call-out service 
              for existing customers.
            </p>
            <a
              href="tel:+442012345678"
              className="inline-flex items-center space-x-2 bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
            >
              <Phone className="w-5 h-5" />
              <span>Emergency: +44 20 1234 5678</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
