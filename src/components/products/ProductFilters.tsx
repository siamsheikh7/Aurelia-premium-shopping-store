'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp, X, Filter } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import { Button } from '@/components/common/Button'
import { PriceRangeSlider } from './PriceRangeSlider'
import type { Category } from '@/types/product'

interface ActiveFilterState {
  categories: string[]
  brands: string[]
  priceRange: [number, number]
  rating: number
  inStock: boolean
}

interface ProductFiltersProps {
  categories: Category[]
  brands: string[]
  activeFilters: ActiveFilterState
  onFilterChange: (filters: Partial<ActiveFilterState>) => void
  onClearFilters: () => void
  hasActiveFilters: boolean
  productCount: number
}

export function ProductFilters({
  categories,
  brands,
  activeFilters,
  onFilterChange,
  onClearFilters,
  hasActiveFilters,
}: ProductFiltersProps) {
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    categories: true,
    brands: true,
    price: true,
    rating: true,
    availability: true,
  })

  const toggleSection = (section: string) => {
    setOpenSections(prev => ({ ...prev, [section]: !prev[section] }))
  }

  const handleCategoryChange = (categoryId: string) => {
    const newCategories = activeFilters.categories.includes(categoryId)
      ? activeFilters.categories.filter(c => c !== categoryId)
      : [...activeFilters.categories, categoryId]
    onFilterChange({ categories: newCategories })
  }

  const handleBrandChange = (brand: string) => {
    const newBrands = activeFilters.brands.includes(brand)
      ? activeFilters.brands.filter(b => b !== brand)
      : [...activeFilters.brands, brand]
    onFilterChange({ brands: newBrands })
  }

  const handleRatingChange = (rating: number) => {
    onFilterChange({ rating: activeFilters.rating === rating ? 0 : rating })
  }

  const handleInStockChange = () => {
    onFilterChange({ inStock: !activeFilters.inStock })
  }

  const handlePriceRangeChange = (range: [number, number]) => {
    onFilterChange({ priceRange: range })
  }

  const renderCategoryTree = (cats: Category[], level = 0) => (
    <div className={cn('space-y-1', level > 0 && 'pl-4')}>
      {cats.map(cat => (
        <label key={cat.id} className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={activeFilters.categories.includes(cat.slug)}
            onChange={() => handleCategoryChange(cat.slug)}
            className="w-4 h-4 rounded border-primary-300 text-accent-600 focus:ring-accent-500"
          />
          <span className="text-sm text-primary-900">{cat.name}</span>
          {cat.productCount > 0 && (
            <span className="ml-auto text-xs text-primary-400">({cat.productCount})</span>
          )}
        </label>
      ))}
    </div>
  )

  return (
    <aside className="lg:w-64 flex-shrink-0" aria-label="Product filters">
      <div className="sticky top-24 space-y-6">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-primary-900">Filters</h2>
          {hasActiveFilters && (
            <Button variant="ghost" size="sm" onClick={onClearFilters}>
              <X className="w-4 h-4 mr-1" />
              Clear All
            </Button>
          )}
        </div>

        <FilterSection title="Categories" open={openSections.categories} onToggle={() => toggleSection('categories')} count={activeFilters.categories.length}>
          {renderCategoryTree(categories)}
        </FilterSection>

        <FilterSection title="Brands" open={openSections.brands} onToggle={() => toggleSection('brands')} count={activeFilters.brands.length}>
          <div className="space-y-2 max-h-48 overflow-y-auto">
            {brands.map(brand => (
              <label key={brand} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={activeFilters.brands.includes(brand)}
                  onChange={() => handleBrandChange(brand)}
                  className="w-4 h-4 rounded border-primary-300 text-accent-600 focus:ring-accent-500"
                />
                <span className="text-sm text-primary-900">{brand}</span>
              </label>
            ))}
          </div>
        </FilterSection>

        <FilterSection title="Price" open={openSections.price} onToggle={() => toggleSection('price')} count={activeFilters.priceRange[0] > 0 || activeFilters.priceRange[1] < 2500 ? 1 : 0}>
          <PriceRangeSlider
            min={0}
            max={2500}
            value={activeFilters.priceRange}
            onChange={handlePriceRangeChange}
          />
        </FilterSection>

        <FilterSection title="Rating" open={openSections.rating} onToggle={() => toggleSection('rating')} count={activeFilters.rating > 0 ? 1 : 0}>
          <div className="space-y-2">
            {[4, 3, 2, 1].map(stars => (
              <label key={stars} className="flex items-center gap-2 cursor-pointer">
                <input
                  type="radio"
                  name="rating"
                  checked={activeFilters.rating === stars}
                  onChange={() => handleRatingChange(stars)}
                  className="w-4 h-4 text-accent-600 focus:ring-accent-500"
                />
                <span className="flex items-center gap-1 text-sm text-primary-900">
                  <span className="text-accent-500">★</span>{' '}
                  {stars}+ stars
                </span>
              </label>
            ))}
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="radio"
                name="rating"
                checked={activeFilters.rating === 0}
                onChange={() => handleRatingChange(0)}
                className="w-4 h-4 text-accent-600 focus:ring-accent-500"
              />
              <span className="text-sm text-primary-900">All ratings</span>
            </label>
          </div>
        </FilterSection>

        <FilterSection title="Availability" open={openSections.availability} onToggle={() => toggleSection('availability')} count={activeFilters.inStock ? 1 : 0}>
          <div className="space-y-2">
            <label className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={activeFilters.inStock}
                onChange={handleInStockChange}
                className="w-4 h-4 rounded border-primary-300 text-accent-600 focus:ring-accent-500"
              />
              <span className="text-sm text-primary-900">In Stock Only</span>
            </label>
          </div>
        </FilterSection>
      </div>
    </aside>
  )
}

function FilterSection({ title, open, onToggle, count, children }: { title: string; open: boolean; onToggle: () => void; count: number; children: React.ReactNode }) {
  return (
    <div className="border border-primary-100 rounded-xl overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-4 bg-primary-50 hover:bg-primary-100 transition-colors"
        aria-expanded={open}
      >
        <span className="font-medium text-primary-900">{title}</span>
        <div className="flex items-center gap-2">
          {count > 0 && (
            <span className="px-2 py-0.5 text-xs font-semibold text-accent-600 bg-accent-50 rounded-full">
              {count}
            </span>
          )}
          {open ? <ChevronUp className="w-5 h-5 text-primary-500" /> : <ChevronDown className="w-5 h-5 text-primary-500" />}
        </div>
      </button>
      <div className={cn('transition-all duration-fast', open ? 'p-4' : 'h-0 overflow-hidden p-0')}>
        {children}
      </div>
    </div>
  )
}

export function MobileFiltersTrigger({ hasActiveFilters, onClick }: { hasActiveFilters: boolean; onClick: () => void }) {
  return (
    <Button variant="outline" fullWidth onClick={onClick} className="lg:hidden">
      <Filter className="w-4 h-4 mr-2" />
      Filters {hasActiveFilters && (
        <span className="ml-2 px-2 py-0.5 text-xs font-semibold bg-accent-500 text-white rounded-full">
          Active
        </span>
      )}
    </Button>
  )
}

export function MobileFiltersDrawer({ isOpen, onClose, children }: { isOpen: boolean; onClose: () => void; children: React.ReactNode }) {
  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed inset-y-0 right-0 z-50 w-full max-w-sm bg-white shadow-2xl lg:hidden flex flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="Filters"
          >
            <div className="flex items-center justify-between p-4 border-b border-primary-100">
              <h2 className="text-lg font-semibold text-primary-900">Filters</h2>
              <button
                onClick={onClose}
                className="p-2 rounded-lg text-primary-400 hover:text-primary-600 hover:bg-primary-100 transition-colors"
                aria-label="Close filters"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-4">{children}</div>
            <div className="p-4 border-t border-primary-100 bg-primary-50 flex gap-3">
              <Button variant="outline" fullWidth onClick={onClose}>
                Cancel
              </Button>
              <Button fullWidth>Apply Filters</Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

import { motion, AnimatePresence } from 'framer-motion'