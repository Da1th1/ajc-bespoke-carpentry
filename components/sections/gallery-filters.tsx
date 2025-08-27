"use client"

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Filter, Grid, List } from 'lucide-react'

const categories = [
  'All Projects',
  'Fitted Wardrobes',
  'Alcove Units',
  'Custom Kitchens',
  'Custom Woodwork',
  'Joinery',
  'Renovations'
]

const viewModes = [
  { id: 'grid', icon: Grid, label: 'Grid View' },
  { id: 'list', icon: List, label: 'List View' }
]

interface GalleryFiltersProps {
  selectedCategory: string
  onCategoryChange: (category: string) => void
  viewMode: string
  onViewModeChange: (mode: string) => void
}

export function GalleryFilters({ 
  selectedCategory, 
  onCategoryChange, 
  viewMode, 
  onViewModeChange 
}: GalleryFiltersProps) {
  return (
    <section className="py-8 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
          {/* Category Filters */}
          <div className="flex items-center space-x-2">
            <Filter className="w-5 h-5 text-gray-500 dark:text-gray-400" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Filter by:
            </span>
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => onCategoryChange(category)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 ${
                    selectedCategory === category
                      ? 'bg-primary text-white shadow-md'
                      : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>

          {/* View Mode Toggle */}
          <div className="flex items-center space-x-2 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
            {viewModes.map((mode) => (
              <button
                key={mode.id}
                onClick={() => onViewModeChange(mode.id)}
                className={`p-2 rounded-md transition-all duration-200 ${
                  viewMode === mode.id
                    ? 'bg-white dark:bg-gray-600 text-primary shadow-sm'
                    : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200'
                }`}
                aria-label={mode.label}
              >
                <mode.icon className="w-5 h-5" />
              </button>
            ))}
          </div>
        </div>

        {/* Active Filters Display */}
        {selectedCategory !== 'All Projects' && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-4 flex items-center space-x-2"
          >
            <span className="text-sm text-gray-500 dark:text-gray-400">
              Showing:
            </span>
            <span className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-medium">
              <span>{selectedCategory}</span>
              <button
                onClick={() => onCategoryChange('All Projects')}
                className="w-4 h-4 rounded-full bg-primary text-white flex items-center justify-center hover:bg-primary/80 transition-colors duration-200"
                aria-label="Clear filter"
              >
                ×
              </button>
            </span>
          </motion.div>
        )}
      </div>
    </section>
  )
}
