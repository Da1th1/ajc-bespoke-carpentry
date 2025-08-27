"use client"

import { motion } from 'framer-motion'
import { 
  Award, 
  Clock, 
  Shield, 
  Users, 
  Truck, 
  Heart,
  CheckCircle,
  Star
} from 'lucide-react'

const features = [
  {
    icon: Award,
    title: 'Award-Winning Craftsmanship',
    description: 'Recognized for excellence in bespoke carpentry with industry awards and certifications.',
    color: 'text-yellow-500'
  },
  {
    icon: Clock,
    title: 'Timely Delivery',
    description: 'We respect your time with guaranteed project completion dates and regular updates.',
    color: 'text-blue-500'
  },
  {
    icon: Shield,
    title: 'Quality Guarantee',
    description: 'All our work comes with comprehensive warranties and satisfaction guarantees.',
    color: 'text-green-500'
  },
  {
    icon: Users,
    title: 'Expert Team',
    description: 'Skilled craftsmen with 15+ years of experience in bespoke woodwork and joinery.',
    color: 'text-purple-500'
  },
  {
    icon: Truck,
    title: 'Free Consultation',
    description: 'Complimentary site visits and detailed quotes with no hidden costs.',
    color: 'text-orange-500'
  },
  {
    icon: Heart,
    title: 'Customer First',
    description: 'Your satisfaction is our priority with personalized service and attention to detail.',
    color: 'text-red-500'
  }
]

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1
    }
  }
}

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6
    }
  }
}

export function FeaturesSection() {
  return (
    <section className="section-padding bg-gray-50 dark:bg-gray-900">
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
            Why Choose AJC Bespoke Carpentry?
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            We combine traditional craftsmanship with modern techniques to deliver exceptional 
            results that exceed your expectations every time.
          </p>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 group"
            >
              {/* Icon */}
              <div className={`w-16 h-16 rounded-lg bg-gray-100 dark:bg-gray-700 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <feature.icon className={`w-8 h-8 ${feature.color}`} />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-4">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-16"
        >
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
            <div className="flex items-center justify-center space-x-2 mb-4">
              <CheckCircle className="w-6 h-6 text-green-500" />
              <span className="text-lg font-semibold text-gray-900 dark:text-white">
                Ready to Start Your Project?
              </span>
            </div>
            <p className="text-gray-600 dark:text-gray-300 mb-6 max-w-2xl mx-auto">
              Join hundreds of satisfied customers who have transformed their spaces with our 
              bespoke carpentry services. Get your free consultation today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="/contact"
                className="btn-primary px-8 py-3 flex items-center space-x-2"
              >
                <Star className="w-5 h-5" />
                <span>Get Free Quote</span>
              </a>
              <a
                href="/gallery"
                className="btn-outline px-8 py-3"
              >
                View Portfolio
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
