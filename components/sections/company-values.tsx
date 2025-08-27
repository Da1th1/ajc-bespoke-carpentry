"use client"

import { motion } from 'framer-motion'
import { Heart, Shield, Star, Users, Award, Zap } from 'lucide-react'

const values = [
  {
    icon: Heart,
    title: 'Passion for Craftsmanship',
    description: 'We approach every project with genuine passion and dedication to creating exceptional results.',
    color: 'text-red-500'
  },
  {
    icon: Shield,
    title: 'Quality Assurance',
    description: 'Every piece we create meets our rigorous quality standards and comes with comprehensive warranties.',
    color: 'text-blue-500'
  },
  {
    icon: Star,
    title: 'Excellence in Service',
    description: 'We strive for excellence in every aspect of our service, from initial consultation to final completion.',
    color: 'text-yellow-500'
  },
  {
    icon: Users,
    title: 'Customer First',
    description: 'Your vision and satisfaction are our top priorities. We listen, understand, and deliver.',
    color: 'text-green-500'
  },
  {
    icon: Award,
    title: 'Continuous Improvement',
    description: 'We constantly refine our skills and techniques to deliver the best possible results.',
    color: 'text-purple-500'
  },
  {
    icon: Zap,
    title: 'Innovation',
    description: 'We combine traditional craftsmanship with modern techniques and innovative solutions.',
    color: 'text-orange-500'
  }
]

export function CompanyValues() {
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
            Our Core Values
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            These fundamental principles guide everything we do, ensuring we deliver 
            exceptional results while maintaining the highest standards of integrity and service.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((value, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 group"
            >
              {/* Icon */}
              <div className={`w-16 h-16 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <value.icon className={`w-8 h-8 ${value.color}`} />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                {value.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-16"
        >
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
            <h3 className="text-2xl font-serif font-bold text-gray-900 dark:text-white mb-6">
              Our Mission
            </h3>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto">
              To transform spaces and exceed expectations through exceptional bespoke carpentry, 
              combining traditional craftsmanship with modern innovation. We are committed to 
              delivering quality, reliability, and outstanding customer service on every project.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
