'use client'

import { ChevronDown, ChevronUp } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

interface ProductSortProps {
  sortBy: 'newest' | 'price-asc' | 'price-desc' | 'popularity' | 'rating'
  onSortChange: (sortBy: ProductSortProps['sortBy']) => void
  className?: string
}

const sortOptions = [
  { value: 'newest', label: 'Newest Arrivals' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
  { value: 'popularity', label: 'Most Popular' },
  { value: 'rating', label: 'Top Rated' },
] as const

export function ProductSort({ sortBy, onSortChange, className }: ProductSortProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className={cn('relative', className)}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2.5 rounded-lg border border-primary-200 bg-white text-sm font-medium text-primary-900 hover:bg-primary-50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label="Sort products"
      >
        <span>Sort by</span>
        <span className="text-primary-500">{sortOptions.find(o => o.value === sortBy)?.label}</span>
        {isOpen ? <ChevronUp className="w-4 h-4 text-primary-500" /> : <ChevronDown className="w-4 h-4 text-primary-500" />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.15 }}
            className="absolute right-0 top-full mt-2 w-56 bg-white border border-primary-100 rounded-xl shadow-xl py-2 z-50"
            role="listbox"
          >
            {sortOptions.map(option => (
              <button
                key={option.value}
                onClick={() => { onSortChange(option.value); setIsOpen(false) }}
                className={cn(
                  'w-full px-4 py-2.5 text-sm text-left transition-colors',
                  sortBy === option.value
                    ? 'bg-accent-50 text-accent-700 font-medium'
                    : 'text-primary-900 hover:bg-primary-50'
                )}
                role="option"
                aria-selected={sortBy === option.value}
              >
                {option.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {isOpen && (
        <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} aria-hidden="true" />
      )}
    </div>
  )
}

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'