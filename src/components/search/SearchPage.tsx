'use client'

import { useState, useEffect, useCallback } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Search, X } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import { ProductCard } from '@/components/products/ProductCard'
import { ProductFilters } from '@/components/products/ProductFilters'
import { ProductSort } from '@/components/products/ProductSort'
import { ProductGridSkeleton } from '@/components/common/LoadingSkeleton'
import { EmptyState } from '@/components/common/EmptyState'
import { Button } from '@/components/common/Button'
import { Pagination } from '@/components/common/Pagination'
import { ActiveFilters } from '@/components/products/ActiveFilters'
import type { Product, Category } from '@/types/product'
import { useRouter } from 'next/navigation'

interface SearchPageProps {
  query: string
  initialProducts: Product[]
  categories: Category[]
}

export function SearchPage({ query, initialProducts, categories }: SearchPageProps) {
  const router = useRouter()

  const [products, setProducts] = useState<Product[]>(initialProducts)
  const [total, setTotal] = useState(initialProducts.length)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [searchQuery, setSearchQuery] = useState(query)
  const [filters, setFilters] = useState({
    categories: [] as string[],
    brands: [] as string[],
    priceRange: [0, 2500] as [number, number],
    rating: 0,
    inStock: false,
  })
  const [sortBy, setSortBy] = useState<'newest' | 'price-asc' | 'price-desc' | 'popularity' | 'rating'>('newest')
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')

  const hasActiveFilters = filters.categories.length > 0 || filters.brands.length > 0 ||
    filters.priceRange[0] > 0 || filters.priceRange[1] < 2500 ||
    filters.rating > 0 || filters.inStock

  const fetchProducts = useCallback(async (newPage = 1) => {
    if (!searchQuery.trim()) {
      setProducts([])
      setTotal(0)
      setTotalPages(1)
      return
    }

    setIsLoading(true)
    try {
      const params = new URLSearchParams()
      params.set('q', searchQuery)
      if (filters.categories.length > 0) params.set('category', filters.categories[0])
      if (filters.brands.length > 0) params.set('brand', filters.brands[0])
      params.set('sort', sortBy)
      params.set('page', newPage.toString())
      params.set('limit', '24')

      const response = await fetch(`/api/products?${params.toString()}`)
      const data = await response.json()
      setProducts(data.products)
      setTotal(data.total)
      setPage(data.page)
      setTotalPages(data.totalPages)
    } catch (error) {
      console.error('Failed to fetch products:', error)
    } finally {
      setIsLoading(false)
    }
  }, [searchQuery, filters, sortBy])

  useEffect(() => {
    if (searchQuery) {
      setPage(1)
      fetchProducts(1)
    }
  }, [searchQuery, fetchProducts])

  const handleSearch = (value: string) => {
    setSearchQuery(value)
    router.push(`?q=${encodeURIComponent(value)}`)
  }

  const handleFilterChange = (newFilters: Partial<typeof filters>) => {
    const updatedFilters = { ...filters, ...newFilters }
    setFilters(updatedFilters)
    setPage(1)
    fetchProducts(1)
  }

  const handleSortChange = (newSort: typeof sortBy) => {
    setSortBy(newSort)
    setPage(1)
    fetchProducts(1)
  }

  const handleClearFilters = () => {
    setFilters({
      categories: [],
      brands: [],
      priceRange: [0, 2500],
      rating: 0,
      inStock: false,
    })
    setPage(1)
    fetchProducts(1)
  }

  return (
    <div className="py-8 lg:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          className="mb-8"
        >
          <div className="relative max-w-2xl mx-auto mb-8">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={e => handleSearch(e.target.value)}
              placeholder="Search products, categories, brands..."
              className="w-full px-4 py-3 pl-12 pr-12 text-lg bg-primary-50 border border-primary-200 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
              autoFocus
            />
            {searchQuery && (
              <button
                onClick={() => { handleSearch(''); setSearchQuery('') }}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-primary-400 hover:text-primary-600"
                aria-label="Clear search"
              >
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {searchQuery && (
            <div className="text-center text-primary-600">
              {total > 0 ? (
                <p>
                  Found <strong className="text-primary-900">{total}</strong> {total === 1 ? 'result' : 'results'}
                  {hasActiveFilters && <span className="ml-2">· filters applied</span>}
                </p>
              ) : (
                <p>No results found for <strong className="text-primary-900">&quot;{searchQuery}&quot;</strong></p>
              )}
            </div>
          )}
        </motion.div>

        {!searchQuery ? (
          <SearchSuggestions onSearch={handleSearch} />
        ) : (
          <div className="flex flex-col lg:flex-row gap-8">
            <ProductFilters
              categories={categories}
              brands={['AURELIA', 'MAISON VERDI', 'AURUM', 'CALZATURA', 'KAIHARA', 'AURELIA PERFORMANCE', 'AURELIA HOME']}
              activeFilters={filters}
              onFilterChange={handleFilterChange}
              onClearFilters={handleClearFilters}
              hasActiveFilters={hasActiveFilters}
              productCount={total}
            />

            <div className="flex-1 min-w-0">
              <ActiveFilters filters={filters} onRemove={handleFilterChange} onClearAll={handleClearFilters} />

              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                <ProductSort sortBy={sortBy} onSortChange={handleSortChange} />

                <div className="flex items-center border border-primary-200 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={cn('p-2.5 transition-colors', viewMode === 'grid' ? 'bg-primary-100 text-primary-900' : 'text-primary-400 hover:text-primary-900 hover:bg-primary-50')}
                    aria-label="Grid view"
                    aria-pressed={viewMode === 'grid'}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"/></svg>
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={cn('p-2.5 transition-colors', viewMode === 'list' ? 'bg-primary-100 text-primary-900' : 'text-primary-400 hover:text-primary-900 hover:bg-primary-50')}
                    aria-label="List view"
                    aria-pressed={viewMode === 'list'}
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16"/></svg>
                  </button>
                </div>
              </div>

              <div className={cn(
                'grid gap-6 lg:gap-8',
                viewMode === 'grid'
                  ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'
                  : 'space-y-4'
              )}>
                {isLoading ? (
                  <ProductGridSkeleton count={viewMode === 'grid' ? 8 : 4} />
                ) : products.length === 0 ? (
                  <EmptyState
                    icon={
                      <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    }
                    title={`No results for "${searchQuery}"`}
                    description="We couldn&apos;t find any products matching your search. Try different keywords or browse our categories."
                    action={{
                      label: 'Clear Search',
                      onClick: () => { handleSearch(''); setSearchQuery('') },
                      variant: 'outline',
                    }}
                  />
                ) : (
                  products.map((product, index) => (
                    <motion.div
                      key={product.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05, ease: [0.4, 0, 0.2, 1] }}
                    >
                      {viewMode === 'grid' ? (
                        <ProductCard product={product} />
                      ) : (
                        <ProductCard product={product} variant="compact" showQuickView={false} />
                      )}
                    </motion.div>
                  ))
                )}

                {totalPages > 1 && !isLoading && products.length > 0 && (
                  <Pagination
                    currentPage={page}
                    totalPages={totalPages}
                    onPageChange={setPage}
                  />
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

function SearchSuggestions({ onSearch }: { onSearch: (query: string) => void }) {
  const popularSearches = ['Cashmere', 'Merino Wool', 'Silk Blouse', 'Leather Tote', 'Chelsea Boots', 'Selvedge Denim', 'Wool Coat', 'Silk Scarf']
  const recentSearches = (() => {
    if (typeof window === 'undefined') return [] as string[]
    try {
      const stored = JSON.parse(window.localStorage.getItem('recent_searches') || '[]')
      return Array.isArray(stored) ? stored.filter((term): term is string => typeof term === 'string').slice(0, 5) : []
    } catch {
      return [] as string[]
    }
  })()

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
    >
      {recentSearches.length > 0 && (
        <div className="mb-12">
          <h3 className="font-medium text-primary-900 mb-4">Recent Searches</h3>
          <div className="flex flex-wrap gap-2">
            {recentSearches.map((term: string) => (
              <Button
                key={term}
                variant="ghost"
                size="sm"
                onClick={() => onSearch(term)}
                className="h-auto px-4 py-2"
              >
                {term}
              </Button>
            ))}
          </div>
        </div>
      )}

      <div>
        <h3 className="font-medium text-primary-900 mb-4">Popular Searches</h3>
        <div className="flex flex-wrap gap-2">
          {popularSearches.map(term => (
            <Button
              key={term}
              variant="outline"
              size="sm"
              onClick={() => onSearch(term)}
              className="h-auto px-4 py-2"
            >
              {term}
            </Button>
          ))}
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8"
      >
        {[
          { name: 'Women', href: '/categories/women', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&h=800&fit=crop' },
          { name: 'Men', href: '/categories/men', image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=800&fit=crop' },
          { name: 'Shoes', href: '/categories/shoes', image: 'https://images.unsplash.com/photo-1603491018308-3ea7f3152a5b?w=600&h=800&fit=crop' },
          { name: 'Accessories', href: '/categories/accessories', image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&h=800&fit=crop' },
        ].map(category => (
          <Link
            key={category.name}
            href={category.href}
            className="group relative aspect-square rounded-2xl overflow-hidden bg-primary-100"
          >
            <img
              src={category.image}
              alt=""
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary-950/70 via-primary-950/20 to-transparent" />
            <div className="absolute inset-0 p-6 flex flex-col justify-end">
              <h3 className="font-display font-medium text-white text-xl">{category.name}</h3>
            </div>
          </Link>
        ))}
      </motion.div>
    </motion.div>
  )
}
