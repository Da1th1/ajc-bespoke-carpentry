"use client"

import { motion } from 'framer-motion'
import { Calendar, Award, Users, Building } from 'lucide-react'

const milestones = [
  {
    year: '2008',
    title: 'Company Founded',
    description: 'AJC Bespoke Carpentry was established with a vision to deliver exceptional craftsmanship.',
    icon: Building
  },
  {
    year: '2012',
    title: 'First Major Project',
    description: 'Completed our first large-scale renovation project, establishing our reputation for quality.',
    icon: Award
  },
  {
    year: '2015',
    title: 'Team Expansion',
    description: 'Grew our team to include specialized craftsmen and designers.',
    icon: Users
  },
  {
    year: '2018',
    title: 'Industry Recognition',
    description: 'Received multiple industry awards for excellence in bespoke carpentry.',
    icon: Award
  },
  {
    year: '2021',
    title: 'Digital Transformation',
    description: 'Launched our online presence and digital project management systems.',
    icon: Building
  },
  {
    year: '2024',
    title: 'Future Growth',
    description: 'Continuing to expand our services and reach across London and surrounding areas.',
    icon: Calendar
  }
]

export function HistorySection() {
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
            Our Journey
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            From humble beginnings to industry recognition, discover the milestones that have 
            shaped AJC Bespoke Carpentry into the trusted name it is today.
          </p>
        </motion.div>

        <div className="relative">
          {/* Timeline Line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-primary/20 transform -translate-x-1/2" />

          <div className="space-y-12">
            {milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className={`relative flex items-center ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Timeline Node */}
                <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-6 h-6 bg-primary rounded-full border-4 border-white dark:border-gray-900 z-10" />

                {/* Content */}
                <div className={`flex-1 ${index % 2 === 0 ? 'lg:pr-12' : 'lg:pl-12'}`}>
                  <div className="bg-gray-50 dark:bg-gray-800 rounded-xl p-8 border border-gray-200 dark:border-gray-700">
                    <div className="flex items-center space-x-4 mb-4">
                      <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <milestone.icon className="w-6 h-6 text-primary" />
                      </div>
                      <div>
                        <div className="text-2xl font-bold text-primary">{milestone.year}</div>
                        <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                          {milestone.title}
                        </h3>
                      </div>
                    </div>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      {milestone.description}
                    </p>
                  </div>
                </div>

                {/* Spacer for mobile */}
                <div className="lg:hidden w-full h-8" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Company Values */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20"
        >
          <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 text-white">
            <h3 className="text-2xl font-serif font-bold mb-6 text-center">
              Our Commitment to Excellence
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <h4 className="font-semibold mb-2">Quality</h4>
                <p className="text-white/90 text-sm">
                  We never compromise on quality, using only the finest materials and techniques.
                </p>
              </div>
              <div className="text-center">
                <h4 className="font-semibold mb-2">Craftsmanship</h4>
                <p className="text-white/90 text-sm">
                  Traditional skills combined with modern innovation for exceptional results.
                </p>
              </div>
              <div className="text-center">
                <h4 className="font-semibold mb-2">Customer Service</h4>
                <p className="text-white/90 text-sm">
                  Your satisfaction is our priority, from initial consultation to final completion.
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
