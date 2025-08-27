"use client"

import { motion } from 'framer-motion'
import { CheckCircle, Info } from 'lucide-react'

const pricingTiers = [
  {
    name: 'Basic',
    description: 'Essential carpentry services',
    price: 'From £800',
    features: [
      'Basic joinery work',
      'Standard materials',
      'Professional installation',
      '1-year warranty'
    ],
    popular: false
  },
  {
    name: 'Standard',
    description: 'Most popular choice',
    price: 'From £2,500',
    features: [
      'Custom fitted furniture',
      'Premium materials',
      'Professional installation',
      '3-year warranty',
      'Design consultation'
    ],
    popular: true
  },
  {
    name: 'Premium',
    description: 'Luxury bespoke solutions',
    price: 'From £8,000',
    features: [
      'Full project management',
      'Luxury materials',
      'Professional installation',
      '5-year warranty',
      'Design consultation',
      'Post-installation support'
    ],
    popular: false
  }
]

export function PricingSection() {
  return (
    <section className="py-16 bg-white dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 dark:text-white mb-4">
            Transparent Pricing
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            We believe in transparent, fair pricing with no hidden costs. 
            Get a detailed quote for your specific project.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {pricingTiers.map((tier, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative rounded-2xl p-8 ${
                tier.popular 
                  ? 'bg-primary text-white ring-4 ring-primary/20' 
                  : 'bg-gray-50 dark:bg-gray-800 border border-gray-200 dark:border-gray-700'
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                  <span className="bg-secondary text-white px-4 py-2 rounded-full text-sm font-semibold">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className={`text-2xl font-bold mb-2 ${
                  tier.popular ? 'text-white' : 'text-gray-900 dark:text-white'
                }`}>
                  {tier.name}
                </h3>
                <p className={`text-lg mb-4 ${
                  tier.popular ? 'text-white/80' : 'text-gray-600 dark:text-gray-300'
                }`}>
                  {tier.description}
                </p>
                <div className={`text-4xl font-bold ${
                  tier.popular ? 'text-white' : 'text-primary'
                }`}>
                  {tier.price}
                </div>
              </div>

              <ul className="space-y-4 mb-8">
                {tier.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="flex items-center space-x-3">
                    <CheckCircle className={`w-5 h-5 flex-shrink-0 ${
                      tier.popular ? 'text-white' : 'text-green-500'
                    }`} />
                    <span className={tier.popular ? 'text-white/90' : 'text-gray-700 dark:text-gray-300'}>
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>

              <button className={`w-full py-3 px-6 rounded-lg font-semibold transition-colors duration-200 ${
                tier.popular
                  ? 'bg-white text-primary hover:bg-gray-100'
                  : 'bg-primary text-white hover:bg-primary/90'
              }`}>
                Get Quote
              </button>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-16"
        >
          <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-2xl p-8 max-w-4xl mx-auto">
            <div className="flex items-center justify-center space-x-3 mb-4">
              <Info className="w-6 h-6 text-blue-600 dark:text-blue-400" />
              <h3 className="text-xl font-semibold text-blue-800 dark:text-blue-200">
                Need a Custom Quote?
              </h3>
            </div>
            <p className="text-blue-700 dark:text-blue-300 mb-6">
              Every project is unique. Contact us for a personalized quote based on your specific 
              requirements, materials, and project scope.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center space-x-2 bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors duration-200"
            >
              <span>Get Custom Quote</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
