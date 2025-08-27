"use client"

import { motion } from 'framer-motion'
import { MapPin, Navigation } from 'lucide-react'

export function LocationMap() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-200 dark:border-gray-700"
    >
      <h2 className="text-2xl font-serif font-bold text-gray-900 dark:text-white mb-6">
        Our Location & Coverage
      </h2>

      <div className="space-y-6">
        {/* Map Placeholder */}
        <div className="bg-gray-100 dark:bg-gray-700 rounded-lg h-64 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600 dark:text-gray-400">
              Interactive map will be integrated here
            </p>
            <p className="text-sm text-gray-500 dark:text-gray-500 mt-2">
              Google Maps or similar service integration
            </p>
          </div>
        </div>

        {/* Coverage Information */}
        <div className="space-y-4">
          <h3 className="font-semibold text-gray-900 dark:text-white">
            Service Coverage Areas
          </h3>
          
          <div className="grid grid-cols-2 gap-3">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span className="text-sm text-gray-600 dark:text-gray-400">Central London</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span className="text-sm text-gray-600 dark:text-gray-400">West London</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span className="text-sm text-gray-600 dark:text-gray-400">North London</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span className="text-sm text-gray-600 dark:text-gray-400">East London</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span className="text-sm text-gray-600 dark:text-gray-400">South London</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-primary rounded-full"></div>
              <span className="text-sm text-gray-600 dark:text-gray-400">Greater London</span>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">
              We also travel to surrounding counties for larger projects:
            </p>
            <div className="flex flex-wrap gap-2">
              {['Surrey', 'Kent', 'Essex', 'Hertfordshire', 'Buckinghamshire'].map((county) => (
                <span 
                  key={county}
                  className="text-xs bg-primary/10 text-primary px-3 py-1 rounded-full"
                >
                  {county}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Travel Information */}
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
          <div className="flex items-start space-x-3">
            <Navigation className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5 flex-shrink-0" />
            <div>
              <h4 className="font-semibold text-blue-800 dark:text-blue-200 mb-2">
                Travel & Coverage
              </h4>
              <p className="text-blue-700 dark:text-blue-300 text-sm">
                We offer free consultations within a 30-mile radius of Central London. 
                For projects outside this area, we may charge a small travel fee. 
                Contact us to discuss your specific location and requirements.
              </p>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}
