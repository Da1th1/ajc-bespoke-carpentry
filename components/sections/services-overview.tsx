"use client"

import { motion } from 'framer-motion'
import Link from 'next/link'
import { ChevronRight, ArrowRight } from 'lucide-react'

const services = [
  {
    title: 'Fitted Wardrobes',
    description: 'Custom-designed wardrobes that maximize your space and complement your interior design.',
    image: '/images/services/fitted-wardrobes.jpg',
    href: '/services#fitted-wardrobes',
    features: ['Space optimization', 'Custom shelving', 'Integrated lighting', 'Premium materials'],
    startingPrice: 'From £2,500'
  },
  {
    title: 'Alcove Units',
    description: 'Bespoke storage solutions that transform awkward spaces into functional, beautiful storage areas.',
    image: '/images/services/alcove-units.jpg',
    href: '/services#alcove-units',
    features: ['Perfect fit', 'Hidden storage', 'Built-in features', 'Seamless integration'],
    startingPrice: 'From £1,800'
  },
  {
    title: 'Custom Kitchens',
    description: 'Handcrafted kitchen units and cabinets that combine functionality with stunning aesthetics.',
    image: '/images/services/custom-kitchens.jpg',
    href: '/services#kitchens',
    features: ['Handcrafted cabinets', 'Custom worktops', 'Integrated appliances', 'Unique designs'],
    startingPrice: 'From £8,000'
  },
  {
    title: 'Custom Woodwork',
    description: 'Unique wooden features and furniture pieces that add character and value to your home.',
    image: '/images/services/custom-woodwork.jpg',
    href: '/services#custom-woodwork',
    features: ['One-of-a-kind pieces', 'Premium hardwoods', 'Expert joinery', 'Timeless design'],
    startingPrice: 'From £1,200'
  },
  {
    title: 'Joinery Services',
    description: 'Professional joinery work including doors, windows, staircases, and architectural features.',
    image: '/images/services/joinery.jpg',
    href: '/services#joinery',
    features: ['Traditional techniques', 'Modern precision', 'Quality materials', 'Expert installation'],
    startingPrice: 'From £800'
  },
  {
    title: 'Renovations',
    description: 'Complete renovation services that transform your space with bespoke carpentry solutions.',
    image: '/images/services/renovations.jpg',
    href: '/services#renovations',
    features: ['Full project management', 'Design consultation', 'Quality craftsmanship', 'Timely completion'],
    startingPrice: 'From £5,000'
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6
    }
  }
}

export function ServicesOverview() {
  return (
    <section className="section-padding bg-white dark:bg-gray-900">
      <div className="container mx-auto container-padding">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-gray-900 dark:text-white mb-4">
            Our Bespoke Services
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            From concept to completion, we deliver exceptional craftsmanship across all our services. 
            Each project is unique, tailored to your specific needs and preferences.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {services.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="group"
            >
              <div className="bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700">
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <div 
                    className="w-full h-full bg-cover bg-center bg-no-repeat group-hover:scale-110 transition-transform duration-500"
                    style={{
                      backgroundImage: `url(${service.image})`,
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl font-semibold text-white mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-gray-200">
                      {service.startingPrice}
                    </p>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features */}
                  <ul className="space-y-2 mb-6">
                    {service.features.map((feature, featureIndex) => (
                      <li key={featureIndex} className="flex items-center space-x-2">
                        <ChevronRight className="w-4 h-4 text-primary flex-shrink-0" />
                        <span className="text-sm text-gray-600 dark:text-gray-300">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA */}
                  <Link
                    href={service.href}
                    className="inline-flex items-center space-x-2 text-primary hover:text-primary/80 font-medium transition-colors duration-200 group-hover:translate-x-1"
                  >
                    <span>Learn More</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center"
        >
          <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 text-white">
            <h3 className="text-2xl md:text-3xl font-serif font-bold mb-4">
              Ready to Transform Your Space?
            </h3>
            <p className="text-lg text-white/90 mb-6 max-w-2xl mx-auto">
              Get a free consultation and quote for your bespoke carpentry project. 
              Our experts will visit your home and provide personalized recommendations.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link
                href="/contact"
                className="bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200 flex items-center space-x-2"
              >
                <span>Get Free Consultation</span>
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link
                href="/services"
                className="border-2 border-white text-white px-8 py-3 rounded-lg font-semibold hover:bg-white hover:text-primary transition-all duration-200"
              >
                View All Services
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
