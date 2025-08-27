"use client"

import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Sarah Johnson',
    location: 'Chelsea, London',
    rating: 5,
    text: 'AJC transformed our awkward alcove into the most beautiful fitted wardrobe. The attention to detail is incredible and the quality is outstanding. Highly recommend!',
    project: 'Fitted Wardrobe & Alcove Unit',
    image: '/images/testimonials/sarah-johnson.jpg'
  },
  {
    name: 'Michael Chen',
    location: 'Islington, London',
    rating: 5,
    text: 'We had our entire kitchen renovated by AJC and the result is stunning. The craftsmanship is exceptional and they completed the project on time and within budget.',
    project: 'Complete Kitchen Renovation',
    image: '/images/testimonials/michael-chen.jpg'
  },
  {
    name: 'Emma Thompson',
    location: 'Kensington, London',
    rating: 5,
    text: 'The custom woodwork they created for our living room is absolutely beautiful. Every piece is perfectly crafted and fits seamlessly into our home design.',
    project: 'Custom Woodwork & Joinery',
    image: '/images/testimonials/emma-thompson.jpg'
  },
  {
    name: 'David Williams',
    location: 'Hampstead, London',
    rating: 5,
    text: 'Professional, reliable, and incredibly skilled. AJC delivered exactly what we envisioned and more. The quality of their work is second to none.',
    project: 'Fitted Wardrobes & Storage',
    image: '/images/testimonials/david-williams.jpg'
  },
  {
    name: 'Lisa Rodriguez',
    location: 'Fulham, London',
    rating: 5,
    text: 'From the initial consultation to the final installation, the service was impeccable. Our new fitted wardrobes have completely transformed our bedroom.',
    project: 'Master Bedroom Wardrobes',
    image: '/images/testimonials/lisa-rodriguez.jpg'
  },
  {
    name: 'James Wilson',
    location: 'Wandsworth, London',
    rating: 5,
    text: 'AJC built us a beautiful custom kitchen that exceeded our expectations. The team was professional, clean, and delivered exceptional results.',
    project: 'Bespoke Kitchen Design',
    image: '/images/testimonials/james-wilson.jpg'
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

export function TestimonialsSection() {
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
            What Our Customers Say
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Don't just take our word for it. Here's what our satisfied customers have to say 
            about their experience with AJC Bespoke Carpentry.
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
        >
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700"
            >
              {/* Quote Icon */}
              <div className="flex justify-between items-start mb-4">
                <Quote className="w-8 h-8 text-primary/20" />
                <div className="flex space-x-1">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>

              {/* Testimonial Text */}
              <blockquote className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </blockquote>

              {/* Project Type */}
              <div className="bg-primary/10 rounded-lg px-3 py-2 mb-4 inline-block">
                <span className="text-sm font-medium text-primary">
                  {testimonial.project}
                </span>
              </div>

              {/* Customer Info */}
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center overflow-hidden">
                  <div 
                    className="w-full h-full bg-cover bg-center bg-no-repeat"
                    style={{
                      backgroundImage: `url(${testimonial.image})`,
                    }}
                  />
                </div>
                <div>
                  <div className="font-semibold text-gray-900 dark:text-white">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-500 dark:text-gray-400">
                    {testimonial.location}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Trust Indicators */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center"
        >
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg max-w-4xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">4.9/5</div>
                <div className="text-gray-600 dark:text-gray-300">Average Rating</div>
                <div className="flex justify-center mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">98%</div>
                <div className="text-gray-600 dark:text-gray-300">Customer Satisfaction</div>
                <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Based on 500+ reviews
                </div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary mb-2">100%</div>
                <div className="text-gray-600 dark:text-gray-300">Recommend to Friends</div>
                <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                  Every customer surveyed
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-12"
        >
          <p className="text-lg text-gray-600 dark:text-gray-300 mb-6">
            Ready to experience the same level of quality and service?
          </p>
          <a
            href="/contact"
            className="btn-primary text-lg px-8 py-3"
          >
            Get Your Free Quote Today
          </a>
        </motion.div>
      </div>
    </section>
  )
}
