"use client"

import { motion } from 'framer-motion'
import { Phone, Mail, MapPin, Clock, Car } from 'lucide-react'

const officeHours = [
  { day: 'Monday', hours: '8:00 AM - 6:00 PM' },
  { day: 'Tuesday', hours: '8:00 AM - 6:00 PM' },
  { day: 'Wednesday', hours: '8:00 AM - 6:00 PM' },
  { day: 'Thursday', hours: '8:00 AM - 6:00 PM' },
  { day: 'Friday', hours: '8:00 AM - 6:00 PM' },
  { day: 'Saturday', hours: '9:00 AM - 4:00 PM' },
  { day: 'Sunday', hours: 'Closed' }
]

const serviceAreas = [
  'Central London',
  'West London',
  'North London',
  'East London',
  'South London',
  'Greater London',
  'Surrey',
  'Kent',
  'Essex',
  'Hertfordshire'
]

export function ContactInfo() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700"
    >
      <h2 className="text-2xl font-serif font-bold text-gray-900 dark:text-white mb-6">
        Contact Information
      </h2>

      <div className="space-y-6">
        {/* Phone & Email */}
        <div className="grid md:grid-cols-2 gap-6">
          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Phone className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Phone</h3>
              <a 
                href="tel:+442012345678" 
                className="text-primary hover:text-primary/80 transition-colors duration-200 font-medium"
              >
                +44 20 1234 5678
              </a>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                Available Mon-Fri, 8AM-6PM
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
              <Mail className="w-6 h-6 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Email</h3>
              <a 
                href="mailto:info@ajcbespokecarpentry.com" 
                className="text-primary hover:text-primary/80 transition-colors duration-200 font-medium"
              >
                info@ajcbespokecarpentry.com
              </a>
              <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                We respond within 24 hours
              </p>
            </div>
          </div>
        </div>

        {/* Address */}
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
            <MapPin className="w-6 h-6 text-primary" />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900 dark:text-white mb-1">Office Address</h3>
            <p className="text-gray-700 dark:text-gray-300">
              AJC Bespoke Carpentry<br />
              London, United Kingdom<br />
              Serving Greater London & Surrounding Areas
            </p>
          </div>
        </div>

        {/* Office Hours */}
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
            <Clock className="w-6 h-6 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Office Hours</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {officeHours.map((schedule, index) => (
                <div key={index} className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">{schedule.day}</span>
                  <span className="text-gray-900 dark:text-white font-medium">{schedule.hours}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Service Areas */}
        <div className="flex items-start space-x-4">
          <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center flex-shrink-0">
            <Car className="w-6 h-6 text-primary" />
          </div>
          <div className="flex-1">
            <h3 className="font-semibold text-gray-900 dark:text-white mb-3">Service Areas</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {serviceAreas.map((area, index) => (
                <span 
                  key={index} 
                  className="text-sm text-gray-600 dark:text-gray-400 bg-gray-100 dark:bg-gray-700 px-3 py-1 rounded-full text-center"
                >
                  {area}
                </span>
              ))}
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400 mt-3">
              We also travel to other areas for larger projects. Contact us to discuss your location.
            </p>
          </div>
        </div>

        {/* Emergency Contact */}
        <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4">
          <h3 className="font-semibold text-red-800 dark:text-red-200 mb-2">
            Emergency Service
          </h3>
          <p className="text-red-700 dark:text-red-300 text-sm mb-3">
            For urgent repairs or emergency situations, we offer 24/7 emergency call-out service for existing customers.
          </p>
          <a
            href="tel:+442012345678"
            className="inline-flex items-center space-x-2 text-red-800 dark:text-red-200 hover:text-red-600 dark:hover:text-red-300 font-medium"
          >
            <Phone className="w-4 h-4" />
            <span>Emergency: +44 20 1234 5678</span>
          </a>
        </div>
      </div>
    </motion.div>
  )
}
