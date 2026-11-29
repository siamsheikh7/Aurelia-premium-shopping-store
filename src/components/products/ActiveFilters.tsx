'use client'

import { X } from 'lucide-react'
import { Button } from '@/components/common/Button'

interface ActiveFiltersProps {
  filters: {
    categories: string[]
    brands: string[]
    priceRange: [number, number]
    rating: number
    inStock: boolean
  }
  onRemove: (filters: Partial<ActiveFiltersProps['filters']>) => void
  onClearAll: () => void
}

export function ActiveFilters({ filters, onRemove, onClearAll }: ActiveFiltersProps) {
  const activeFilters = [
    ...filters.categories.map(c => ({ type: 'category' as const, value: c, label: c.charAt(0).toUpperCase() + c.slice(1) })),
    ...filters.brands.map(b => ({ type: 'brand' as const, value: b, label: b })),
    ...(filters.priceRange[0] > 0 ? [{ type: 'price-min' as const, value: filters.priceRange[0], label: `Min $${filters.priceRange[0]}` }] : []),
    ...(filters.priceRange[1] < 2500 ? [{ type: 'price-max' as const, value: filters.priceRange[1], label: `Max $${filters.priceRange[1]}` }] : []),
    ...(filters.rating > 0 ? [{ type: 'rating' as const, value: filters.rating, label: `${filters.rating}+ Stars` }] : []),
    ...(filters.inStock ? [{ type: 'inStock' as const, value: true, label: 'In Stock' }] : []),
  ]

  if (activeFilters.length === 0) return null

  const handleRemove = (type: string, value: string | number | boolean) => {
    switch (type) {
      case 'category':
        onRemove({ categories: filters.categories.filter(c => typeof value !== 'string' || c !== value) })
        break
      case 'brand':
        onRemove({ brands: filters.brands.filter(b => typeof value !== 'string' || b !== value) })
        break
      case 'price-min':
        onRemove({ priceRange: [0, filters.priceRange[1]] })
        break
      case 'price-max':
        onRemove({ priceRange: [filters.priceRange[0], 2500] })
        break
      case 'rating':
        onRemove({ rating: 0 })
        break
      case 'inStock':
        onRemove({ inStock: false })
        break
    }
  }

  return (
    <div className="flex flex-wrap items-center gap-2 mb-6 p-4 bg-primary-50 rounded-xl border border-primary-100 animate-slide-down">
      <span className="text-sm font-medium text-primary-900 mr-2">Active filters:</span>
      <div className="flex flex-wrap gap-2">
        {activeFilters.map(filter => (
          <span
            key={`${filter.type}-${filter.value}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white border border-primary-200 rounded-full text-sm text-primary-900"
          >
            {filter.label}
            <button
              onClick={() => handleRemove(filter.type, filter.value)}
              className="p-0.5 text-primary-400 hover:text-primary-600 rounded-full hover:bg-primary-100 transition-colors"
              aria-label={`Remove ${filter.label} filter`}
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </span>
        ))}
      </div>
      {activeFilters.length > 1 && (
        <Button variant="ghost" size="sm" onClick={onClearAll} className="ml-2">
          Clear All
        </Button>
      )}
    </div>
  )
}