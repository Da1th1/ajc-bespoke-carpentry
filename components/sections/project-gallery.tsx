"use client"

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Eye, MapPin, Calendar, PoundSterling, ArrowRight } from 'lucide-react'

const projects = [
  {
    id: 1,
    title: 'Modern Fitted Wardrobe',
    description: 'A sleek, contemporary fitted wardrobe with integrated lighting and custom shelving.',
    category: 'Fitted Wardrobes',
    location: 'Chelsea, London',
    duration: '3 weeks',
    budget: '£3,200',
    image: '/images/projects/wardrobe-1.jpg',
    featured: true
  },
  {
    id: 2,
    title: 'Bespoke Kitchen Renovation',
    description: 'Complete kitchen transformation with custom cabinets and premium worktops.',
    category: 'Custom Kitchens',
    location: 'Islington, London',
    duration: '6 weeks',
    budget: '£12,500',
    image: '/images/projects/kitchen-1.jpg',
    featured: true
  },
  {
    id: 3,
    title: 'Alcove Storage Solution',
    description: 'Clever storage solution for an awkward alcove space with hidden compartments.',
    category: 'Alcove Units',
    location: 'Kensington, London',
    duration: '2 weeks',
    budget: '£2,800',
    image: '/images/projects/alcove-1.jpg',
    featured: false
  },
  {
    id: 4,
    title: 'Custom Wooden Staircase',
    description: 'Handcrafted wooden staircase with traditional joinery techniques.',
    category: 'Joinery',
    location: 'Hampstead, London',
    duration: '4 weeks',
    budget: '£8,900',
    image: '/images/projects/staircase-1.jpg',
    featured: false
  },
  {
    id: 5,
    title: 'Home Office Built-ins',
    description: 'Custom built-in desk and storage for a productive home office space.',
    category: 'Custom Woodwork',
    location: 'Fulham, London',
    duration: '3 weeks',
    budget: '£4,500',
    image: '/images/projects/office-1.jpg',
    featured: false
  },
  {
    id: 6,
    title: 'Complete Bedroom Renovation',
    description: 'Full bedroom transformation including fitted wardrobes and custom furniture.',
    category: 'Renovations',
    location: 'Wandsworth, London',
    duration: '5 weeks',
    budget: '£15,200',
    image: '/images/projects/bedroom-1.jpg',
    featured: true
  }
]

export function ProjectGallery() {
  const [selectedCategory, setSelectedCategory] = useState('All Projects')
  const [viewMode, setViewMode] = useState('grid')

  const filteredProjects = selectedCategory === 'All Projects' 
    ? projects 
    : projects.filter(project => project.category === selectedCategory)

  return (
    <section className="py-16 bg-gray-50 dark:bg-gray-900">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Gallery Filters */}
        <div className="mb-12">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            {/* Category Filters */}
            <div className="flex items-center space-x-2">
              <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                Filter by:
              </span>
              <div className="flex flex-wrap gap-2">
                {['All Projects', 'Fitted Wardrobes', 'Alcove Units', 'Custom Kitchens', 'Custom Woodwork', 'Joinery', 'Renovations'].map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                      selectedCategory === category
                        ? 'bg-primary text-white shadow-md'
                        : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-600'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>

            {/* View Mode Toggle */}
            <div className="flex items-center space-x-2 bg-white dark:bg-gray-800 rounded-lg p-1 border border-gray-200 dark:border-gray-600">
              {[
                { id: 'grid', icon: '⊞', label: 'Grid View' },
                { id: 'list', icon: '☰', label: 'List View' }
              ].map((mode) => (
                <button
                  key={mode.id}
                  onClick={() => setViewMode(mode.id)}
                  className={`p-2 rounded-md transition-all duration-200 ${
                    viewMode === mode.id
                      ? 'bg-primary text-white shadow-sm'
                      : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                  }`}
                  aria-label={mode.label}
                >
                  <span className="text-lg">{mode.icon}</span>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Projects Grid/List */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${selectedCategory}-${viewMode}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className={
              viewMode === 'grid' 
                ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'
                : 'space-y-6'
            }
          >
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className={`bg-white dark:bg-gray-800 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-200 dark:border-gray-700 ${
                  viewMode === 'list' ? 'flex' : ''
                }`}
              >
                {/* Image */}
                <div className={`relative overflow-hidden ${
                  viewMode === 'list' ? 'w-48 h-48 flex-shrink-0' : 'h-48'
                }`}>
                  <div 
                    className="w-full h-full bg-cover bg-center bg-no-repeat hover:scale-110 transition-transform duration-500"
                    style={{
                      backgroundImage: `url(${project.image})`,
                    }}
                  />
                  {project.featured && (
                    <div className="absolute top-4 left-4 bg-primary text-white px-3 py-1 rounded-full text-xs font-semibold">
                      Featured
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                </div>

                {/* Content */}
                <div className={`p-6 ${viewMode === 'list' ? 'flex-1' : ''}`}>
                  <div className="mb-4">
                    <span className="inline-block bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-medium mb-3">
                      {project.category}
                    </span>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
                      {project.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Project Details */}
                  <div className={`grid gap-3 mb-4 ${
                    viewMode === 'list' ? 'grid-cols-3' : 'grid-cols-2'
                  }`}>
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">{project.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">{project.duration}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <PoundSterling className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600 dark:text-gray-400">{project.budget}</span>
                    </div>
                  </div>

                  {/* CTA */}
                  <button className="inline-flex items-center space-x-2 text-primary hover:text-primary/80 font-medium transition-colors duration-200 group">
                    <Eye className="w-4 h-4" />
                    <span>View Details</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" />
                  </button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* No Results */}
        {filteredProjects.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="text-gray-500 dark:text-gray-400">
              <p className="text-lg mb-2">No projects found for "{selectedCategory}"</p>
              <p className="text-sm">Try selecting a different category or view all projects.</p>
            </div>
          </motion.div>
        )}

        {/* Load More */}
        {filteredProjects.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="text-center mt-12"
          >
            <button className="btn-outline px-8 py-3">
              Load More Projects
            </button>
          </motion.div>
        )}
      </div>
    </section>
  )
}
