"use client"

import { motion } from 'framer-motion'
import { Linkedin, Mail, Phone } from 'lucide-react'

const teamMembers = [
  {
    name: 'John Smith',
    role: 'Founder & Master Craftsman',
    bio: 'With over 20 years of experience in bespoke carpentry, John leads our team with expertise and passion.',
    image: '/images/team/john-smith.jpg',
    experience: '20+ years',
    specialties: ['Fitted Wardrobes', 'Custom Kitchens', 'Joinery'],
    email: 'john@ajcbespokecarpentry.com',
    phone: '+44 20 1234 5678',
    linkedin: '#'
  },
  {
    name: 'Sarah Johnson',
    role: 'Senior Designer',
    bio: 'Sarah brings creative vision and technical expertise to every project, ensuring stunning results.',
    image: '/images/team/sarah-johnson.jpg',
    experience: '15+ years',
    specialties: ['Interior Design', 'Space Planning', 'Material Selection'],
    email: 'sarah@ajcbespokecarpentry.com',
    phone: '+44 20 1234 5679',
    linkedin: '#'
  },
  {
    name: 'Michael Chen',
    role: 'Lead Joiner',
    bio: 'Michael specializes in traditional joinery techniques and brings precision to every detail.',
    image: '/images/team/michael-chen.jpg',
    experience: '18+ years',
    specialties: ['Traditional Joinery', 'Architectural Features', 'Staircases'],
    email: 'michael@ajcbespokecarpentry.com',
    phone: '+44 20 1234 5680',
    linkedin: '#'
  },
  {
    name: 'Emma Thompson',
    role: 'Project Manager',
    bio: 'Emma ensures every project runs smoothly from start to finish with excellent communication.',
    image: '/images/team/emma-thompson.jpg',
    experience: '12+ years',
    specialties: ['Project Management', 'Client Communication', 'Timeline Management'],
    email: 'emma@ajcbespokecarpentry.com',
    phone: '+44 20 1234 5681',
    linkedin: '#'
  }
]

export function TeamSection() {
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
            Meet Our Team
          </h2>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Our skilled team of craftsmen, designers, and project managers work together 
            to bring your vision to life with exceptional quality and service.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {teamMembers.map((member, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-gray-50 dark:bg-gray-800 rounded-xl p-8 border border-gray-200 dark:border-gray-700 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-start space-x-6">
                {/* Image */}
                <div className="w-24 h-24 rounded-full bg-gray-200 dark:bg-gray-700 flex items-center justify-center overflow-hidden flex-shrink-0">
                  <div 
                    className="w-full h-full bg-cover bg-center bg-no-repeat"
                    style={{
                      backgroundImage: `url(${member.image})`,
                    }}
                  />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-1">
                    {member.name}
                  </h3>
                  <p className="text-primary font-medium mb-2">{member.role}</p>
                  <p className="text-gray-600 dark:text-gray-300 mb-4 leading-relaxed">
                    {member.bio}
                  </p>

                  {/* Experience & Specialties */}
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Experience</div>
                      <div className="font-medium text-gray-900 dark:text-white">{member.experience}</div>
                    </div>
                    <div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Specialties</div>
                      <div className="text-sm text-gray-700 dark:text-gray-300">
                        {member.specialties.slice(0, 2).join(', ')}
                        {member.specialties.length > 2 && '...'}
                      </div>
                    </div>
                  </div>

                  {/* Contact Info */}
                  <div className="flex items-center space-x-4">
                    <a
                      href={`mailto:${member.email}`}
                      className="text-primary hover:text-primary/80 transition-colors duration-200"
                      aria-label={`Email ${member.name}`}
                    >
                      <Mail className="w-4 h-4" />
                    </a>
                    <a
                      href={`tel:${member.phone}`}
                      className="text-primary hover:text-primary/80 transition-colors duration-200"
                      aria-label={`Call ${member.name}`}
                    >
                      <Phone className="w-4 h-4" />
                    </a>
                    <a
                      href={member.linkedin}
                      className="text-primary hover:text-primary/80 transition-colors duration-200"
                      aria-label={`${member.name}'s LinkedIn profile`}
                    >
                      <Linkedin className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Team CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-center mt-16"
        >
          <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 text-white max-w-4xl mx-auto">
            <h3 className="text-2xl font-serif font-bold mb-4">
              Work With Our Expert Team
            </h3>
            <p className="text-white/90 mb-6 max-w-2xl mx-auto">
              Ready to start your project? Our team is here to help you create the perfect 
              bespoke carpentry solution for your space.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center space-x-2 bg-white text-primary px-8 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors duration-200"
            >
              <span>Get Started Today</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
