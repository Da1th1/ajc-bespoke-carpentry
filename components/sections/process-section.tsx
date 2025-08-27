"use client"

import { motion } from 'framer-motion'
import { ClipboardList, Ruler, Hammer, CheckCircle, Truck } from 'lucide-react'

const processSteps = [
  {
    step: 1,
    icon: ClipboardList,
    title: 'Initial Consultation',
    description: 'We discuss your vision, requirements, and budget to understand your project needs.',
    details: [
      'Free site visit and consultation',
      'Project requirements assessment',
      'Budget and timeline discussion',
      'Initial design concepts'
    ]
  },
  {
    step: 2,
    icon: Ruler,
    title: 'Design & Planning',
    description: 'Our team creates detailed designs and plans tailored to your specifications.',
    details: [
      'Detailed measurements and surveys',
      'Custom design creation',
      'Material selection guidance',
      '3D renderings and mockups'
    ]
  },
  {
    step: 3,
    icon: Hammer,
    title: 'Craftsmanship',
    description: 'Expert craftsmen bring your design to life with precision and quality.',
    details: [
      'Premium material sourcing',
      'Expert craftsmanship',
      'Quality control checks',
      'Regular progress updates'
    ]
  },
  {
    step: 4,
    icon: Truck,
    title: 'Installation',
    description: 'Professional installation team ensures perfect fit and finish.',
    details: [
      'Professional installation',
      'Final adjustments',
      'Quality inspection',
      'Clean-up and finishing'
    ]
  },
  {
    step: 5,
    icon: CheckCircle,
    title: 'Completion & Support',
    description: 'Final walkthrough and ongoing support for your satisfaction.',
    details: [
      'Final project walkthrough',
      'Care and maintenance guidance',
      'Warranty documentation',
      'Ongoing support available'
    ]
  }
]

export function ProcessSection() {
  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 dark:text-white mb-4">
            Our Process
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            From initial consultation to final completion, we follow a proven process 
            that ensures quality results and your complete satisfaction.
          </p>
        </motion.div>

        <div className="relative">
          {/* Connection Line */}
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-primary/20 transform -translate-y-1/2 z-0" />

          <div className="grid lg:grid-cols-5 gap-8 relative z-10">
            {processSteps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="text-center"
              >
                {/* Step Number */}
                <div className="w-16 h-16 bg-primary text-white rounded-full flex items-center justify-center mx-auto mb-6 text-xl font-bold relative z-10">
                  {step.step}
                </div>

                {/* Icon */}
                <div className="w-20 h-20 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg border border-gray-200 dark:border-gray-700">
                  <step.icon className="w-10 h-10 text-primary" />
                </div>

                {/* Content */}
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                  {step.description}
                </p>

                {/* Details */}
                <ul className="space-y-2 text-left">
                  {step.details.map((detail, detailIndex) => (
                    <li key={detailIndex} className="flex items-start space-x-2">
                      <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                      <span className="text-sm text-gray-600 dark:text-gray-300">
                        {detail}
                      </span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-16"
        >
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
            <h3 className="text-2xl font-semibold text-gray-900 dark:text-white mb-4">
              Ready to Start Your Project?
            </h3>
            <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
              Let's begin with a free consultation. Our team will visit your space, 
              discuss your vision, and provide a detailed quote.
            </p>
            <a
              href="/contact"
              className="btn-primary px-8 py-3 text-lg"
            >
              Schedule Free Consultation
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
