"use client"

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const categories = [
  {
    title: 'Fitted Wardrobes',
    description: 'Custom-designed wardrobes that maximize your space',
    image: '/images/services/fitted-wardrobes.jpg',
    href: '/services#fitted-wardrobes',
    features: ['Space optimization', 'Custom shelving', 'Integrated lighting']
  },
  {
    title: 'Alcove Units',
    description: 'Bespoke storage solutions for awkward spaces',
    image: '/images/services/alcove-units.jpg',
    href: '/services#alcove-units',
    features: ['Perfect fit', 'Hidden storage', 'Built-in features']
  },
  {
    title: 'Custom Kitchens',
    description: 'Handcrafted kitchen units and cabinets',
    image: '/images/services/custom-kitchens.jpg',
    href: '/services#kitchens',
    features: ['Handcrafted cabinets', 'Custom worktops', 'Unique designs']
  },
  {
    title: 'Custom Woodwork',
    description: 'Unique wooden features and furniture pieces',
    image: '/images/services/custom-woodwork.jpg',
    href: '/services#custom-woodwork',
    features: ['One-of-a-kind pieces', 'Premium hardwoods', 'Timeless design']
  },
  {
    title: 'Joinery Services',
    description: 'Professional joinery work and architectural features',
    image: '/images/services/joinery.jpg',
    href: '/services#joinery',
    features: ['Traditional techniques', 'Modern precision', 'Expert installation']
  },
  {
    title: 'Renovations',
    description: 'Complete renovation services with bespoke solutions',
    image: '/images/services/renovations.jpg',
    href: '/services#renovations',
    features: ['Full project management', 'Design consultation', 'Quality craftsmanship']
  }
]

export function ServiceCategories() {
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
            Service Categories
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Explore our comprehensive range of bespoke carpentry services, each designed 
            to meet your specific needs and exceed your expectations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group"
            >
              <div className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700">
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <div 
                    className="w-full h-full bg-cover bg-center bg-no-repeat group-hover:scale-110 transition-transform duration-500"
                    style={{
                      backgroundImage: `url(${category.image})`,
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">
                    {category.title}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                    {category.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {category.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-primary rounded-full"></div>
                        <span className="text-sm text-gray-600 dark:text-gray-300">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Link
                    href={category.href}
                    className="inline-flex items-center space-x-2 text-primary hover:text-primary/80 font-medium transition-colors duration-200 group-hover:translate-x-1"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
