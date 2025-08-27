"use client"

import { motion } from 'framer-motion'
import { CheckCircle, Clock, PoundSterling } from 'lucide-react'

const services = [
  {
    title: 'Fitted Wardrobes',
    description: 'Custom-designed wardrobes that maximize your space and complement your interior design.',
    features: [
      'Space optimization and planning',
      'Custom shelving and hanging systems',
      'Integrated lighting solutions',
      'Premium materials and finishes',
      'Built-in mirrors and accessories'
    ],
    duration: '2-4 weeks',
    startingPrice: 'From £2,500',
    image: '/images/services/fitted-wardrobes-detail.jpg'
  },
  {
    title: 'Alcove Units',
    description: 'Bespoke storage solutions that transform awkward spaces into functional, beautiful storage areas.',
    features: [
      'Perfect fit for any alcove',
      'Hidden storage compartments',
      'Built-in features and accessories',
      'Seamless integration with existing decor',
      'Customizable shelving and drawers'
    ],
    duration: '1-3 weeks',
    startingPrice: 'From £1,800',
    image: '/images/services/alcove-units-detail.jpg'
  },
  {
    title: 'Custom Kitchens',
    description: 'Handcrafted kitchen units and cabinets that combine functionality with stunning aesthetics.',
    features: [
      'Handcrafted cabinet construction',
      'Custom worktop fabrication',
      'Integrated appliance solutions',
      'Unique design and finishes',
      'Professional installation service'
    ],
    duration: '4-8 weeks',
    startingPrice: 'From £8,000',
    image: '/images/services/custom-kitchens-detail.jpg'
  },
  {
    title: 'Custom Woodwork',
    description: 'Unique wooden features and furniture pieces that add character and value to your home.',
    features: [
      'One-of-a-kind furniture pieces',
      'Premium hardwood selection',
      'Expert joinery techniques',
      'Timeless design principles',
      'Custom finishes and staining'
    ],
    duration: '2-6 weeks',
    startingPrice: 'From £1,200',
    image: '/images/services/custom-woodwork-detail.jpg'
  },
  {
    title: 'Joinery Services',
    description: 'Professional joinery work including doors, windows, staircases, and architectural features.',
    features: [
      'Traditional joinery techniques',
      'Modern precision engineering',
      'Quality material selection',
      'Expert installation service',
      'Comprehensive warranties'
    ],
    duration: '1-4 weeks',
    startingPrice: 'From £800',
    image: '/images/services/joinery-detail.jpg'
  },
  {
    title: 'Renovations',
    description: 'Complete renovation services that transform your space with bespoke carpentry solutions.',
    features: [
      'Full project management',
      'Design consultation services',
      'Quality craftsmanship throughout',
      'Timely project completion',
      'Post-installation support'
    ],
    duration: '6-12 weeks',
    startingPrice: 'From £5,000',
    image: '/images/services/renovations-detail.jpg'
  }
]

export function ServicesList() {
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
            Detailed Service Information
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Get detailed information about each of our services, including features, 
            timelines, and starting prices.
          </p>
        </motion.div>

        <div className="space-y-16">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
              id={service.title.toLowerCase().replace(/\s+/g, '-')}
              className="scroll-mt-20"
            >
              <div className="grid lg:grid-cols-2 gap-12 items-center">
                {/* Content */}
                <div className={index % 2 === 0 ? 'lg:order-1' : 'lg:order-2'}>
                  <h3 className="text-3xl font-serif font-bold text-gray-900 dark:text-white mb-4">
                    {service.title}
                  </h3>
                  <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                    {service.description}
                  </p>

                  {/* Features */}
                  <div className="space-y-3 mb-8">
                    {service.features.map((feature, featureIndex) => (
                      <div key={featureIndex} className="flex items-start space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500 mt-0.5 flex-shrink-0" />
                        <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                      </div>
                    ))}
                  </div>

                  {/* Details */}
                  <div className="grid grid-cols-2 gap-6">
                    <div className="flex items-center space-x-3">
                      <Clock className="w-5 h-5 text-primary" />
                      <div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">Duration</div>
                        <div className="font-semibold text-gray-900 dark:text-white">{service.duration}</div>
                      </div>
                    </div>
                    <div className="flex items-center space-x-3">
                      <PoundSterling className="w-5 h-5 text-primary" />
                      <div>
                        <div className="text-sm text-gray-500 dark:text-gray-400">Starting Price</div>
                        <div className="font-semibold text-gray-900 dark:text-white">{service.startingPrice}</div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Image */}
                <div className={index % 2 === 0 ? 'lg:order-2' : 'lg:order-1'}>
                  <div className="relative h-80 rounded-xl overflow-hidden shadow-lg">
                    <div 
                      className="w-full h-full bg-cover bg-center bg-no-repeat"
                      style={{
                        backgroundImage: `url(${service.image})`,
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
