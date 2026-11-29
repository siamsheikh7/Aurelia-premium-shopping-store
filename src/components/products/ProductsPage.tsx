'use client'

import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Grid, List } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import { ProductCard } from './ProductCard'
import { ProductFilters } from './ProductFilters'
import { ProductSort } from './ProductSort'
import { ProductGridSkeleton } from '@/components/common/LoadingSkeleton'
import { EmptyState, FilterEmptyState } from '@/components/common/EmptyState'
import { Pagination } from '@/components/common/Pagination'
import { ActiveFilters } from './ActiveFilters'
import type { Product, Category } from '@/types/product'
import { useRouter, useSearchParams } from 'next/navigation'

interface ProductsPageProps {
  initialProducts: Product[]
  initialTotal: number
  initialPage: number
  initialTotalPages: number
  categories: Category[]
  brands: string[]
  activeCategory?: string
  activeSubcategory?: string
  activeBrand?: string
  activeSort: 'newest' | 'price-asc' | 'price-desc' | 'popularity' | 'rating'
  searchQuery?: string
}

export function ProductsPage({
  initialProducts,
  initialTotal,
  initialPage,
  initialTotalPages,
  categories,
  brands,
  activeCategory,
  activeSubcategory,
  activeBrand,
  activeSort,
  searchQuery,
}: ProductsPageProps) {
  const router = useRouter()
  const searchParams = useSearchParams()

  const [products, setProducts] = useState<Product[]>(initialProducts)
  const [total, setTotal] = useState(initialTotal)
  const [page, setPage] = useState(initialPage)
  const [totalPages, setTotalPages] = useState(initialTotalPages)
  const [isLoading, setIsLoading] = useState(false)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [filters, setFilters] = useState({
    categories: activeCategory ? [activeCategory] : [] as string[],
    brands: activeBrand ? [activeBrand] : [] as string[],
    priceRange: [0, 2500] as [number, number],
    rating: 0,
    inStock: false,
  })

  const hasActiveFilters = filters.categories.length > 0 || filters.brands.length > 0 ||
    filters.priceRange[0] > 0 || filters.priceRange[1] < 2500 ||
    filters.rating > 0 || filters.inStock

  const fetchProducts = useCallback(async (newPage = 1, newFilters = filters, newSort = activeSort) => {
    setIsLoading(true)
    try {
      const params = new URLSearchParams()
      if (newFilters.categories.length > 0) params.set('category', newFilters.categories[0])
      if (newFilters.brands.length > 0) params.set('brand', newFilters.brands[0])
      if (newFilters.priceRange[0] > 0 || newFilters.priceRange[1] < 2500) {
        params.set('minPrice', newFilters.priceRange[0].toString())
        params.set('maxPrice', newFilters.priceRange[1].toString())
      }
      if (newFilters.rating > 0) params.set('rating', newFilters.rating.toString())
      if (newFilters.inStock) params.set('inStock', 'true')
      params.set('sort', newSort)
      params.set('page', newPage.toString())
      params.set('limit', '24')
      if (searchQuery) params.set('q', searchQuery)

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
  }, [filters, activeSort, searchQuery])

  const handleFilterChange = (newFilters: Partial<typeof filters>) => {
    const updatedFilters = { ...filters, ...newFilters }
    setFilters(updatedFilters)
    setPage(1)
    fetchProducts(1, updatedFilters, activeSort)
    router.push(`?${new URLSearchParams({
      ...Object.fromEntries(searchParams),
      page: '1',
      category: updatedFilters.categories[0] || '',
      brand: updatedFilters.brands[0] || '',
      minPrice: updatedFilters.priceRange[0] > 0 ? updatedFilters.priceRange[0].toString() : '',
      maxPrice: updatedFilters.priceRange[1] < 2500 ? updatedFilters.priceRange[1].toString() : '',
      rating: updatedFilters.rating > 0 ? updatedFilters.rating.toString() : '',
      inStock: updatedFilters.inStock ? 'true' : '',
      sort: activeSort,
      q: searchQuery || '',
    }).toString()}`)
  }

  const handleSortChange = (sortBy: typeof activeSort) => {
    fetchProducts(1, filters, sortBy)
    router.push(`?${new URLSearchParams({
      ...Object.fromEntries(searchParams),
      page: '1',
      sort: sortBy,
    }).toString()}`)
  }

  const handleClearFilters = () => {
    setFilters({
      categories: [],
      brands: [],
      priceRange: [0, 2500],
      rating: 0,
      inStock: false,
    })
    fetchProducts(1, { categories: [], brands: [], priceRange: [0, 2500], rating: 0, inStock: false }, activeSort)
    router.push(`?${new URLSearchParams({
      ...Object.fromEntries(searchParams),
      page: '1',
      category: '',
      brand: '',
      minPrice: '',
      maxPrice: '',
      rating: '',
      inStock: '',
    }).toString()}`)
  }

  const handlePageChange = (newPage: number) => {
    setPage(newPage)
    fetchProducts(newPage)
    router.push(`?${new URLSearchParams({
      ...Object.fromEntries(searchParams),
      page: newPage.toString(),
    }).toString()}`)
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
          <nav className="flex items-center gap-2 text-sm text-primary-500 mb-4" aria-label="Breadcrumb">
            <a href="/" className="hover:text-primary-900 transition-colors">Home</a>
            <span>/</span>
            <a href="/products" className="hover:text-primary-900 transition-colors">Shop</a>
            {activeCategory && (
              <>
                <span>/</span>
                <a href={`/categories/${activeCategory}`} className="hover:text-primary-900 transition-colors">
                  {categories.find(c => c.slug === activeCategory)?.name || activeCategory}
                </a>
              </>
            )}
            {activeSubcategory && (
              <>
                <span>/</span>
                <span className="text-primary-900 capitalize">{activeSubcategory.replace(/-/g, ' ')}</span>
              </>
            )}
            {searchQuery && (
              <>
                <span>/</span>
                <span className="text-primary-900">Search: &quot;{searchQuery}&quot;</span>
              </>
            )}
          </nav>

          <h1 className="font-display font-medium tracking-tight text-primary-900 text-display-sm lg:text-display-md mb-2">
            {activeCategory
              ? categories.find(c => c.slug === activeCategory)?.name
              : searchQuery
              ? `Search Results for "${searchQuery}"`
              : 'All Products'}
          </h1>
          <p className="text-primary-600">
            {total} {total === 1 ? 'product' : 'products'} found
            {hasActiveFilters && <span className="ml-2">· {filters.categories.length + filters.brands.length} filter{filters.categories.length + filters.brands.length !== 1 ? 's' : ''} applied</span>}
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          <ProductFilters
            categories={categories}
            brands={brands}
            activeFilters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
            hasActiveFilters={hasActiveFilters}
            productCount={total}
          />

          <div className="flex-1 min-w-0">
            <ActiveFilters filters={filters} onRemove={handleFilterChange} onClearAll={handleClearFilters} />

            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <ProductSort sortBy={activeSort} onSortChange={handleSortChange} />

                <div className="flex items-center border border-primary-200 rounded-lg overflow-hidden">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={cn('p-2.5 transition-colors', viewMode === 'grid' ? 'bg-primary-100 text-primary-900' : 'text-primary-400 hover:text-primary-900 hover:bg-primary-50')}
                    aria-label="Grid view"
                    aria-pressed={viewMode === 'grid'}
                  >
                    <Grid className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={cn('p-2.5 transition-colors', viewMode === 'list' ? 'bg-primary-100 text-primary-900' : 'text-primary-400 hover:text-primary-900 hover:bg-primary-50')}
                    aria-label="List view"
                    aria-pressed={viewMode === 'list'}
                  >
                    <List className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            <AnimatePresence mode="wait">
              {isLoading ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <ProductGridSkeleton count={viewMode === 'grid' ? 8 : 4} />
                </motion.div>
              ) : products.length === 0 ? (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  {searchQuery ? (
                    <SearchEmptyState query={searchQuery} onClearSearch={() => router.push('/products')} />
                  ) : hasActiveFilters ? (
                    <FilterEmptyState onClearFilters={handleClearFilters} />
                  ) : (
                    <EmptyState
                      icon={
                        <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                        </svg>
                      }
                      title="No products available"
                      description="We couldn&apos;t find any products matching your criteria."
                    />
                  )}
                </motion.div>
              ) : (
                <motion.div
                  key="products"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className={cn(
                    viewMode === 'grid'
                      ? 'grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'
                      : 'space-y-4'
                  )}
                >
                  {products.map((product, index) => (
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
                  ))}
                </motion.div>
              )}

              {totalPages > 1 && !isLoading && products.length > 0 && (
                <motion.div
                  key="pagination"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="mt-12"
                >
                  <Pagination
                    currentPage={page}
                    totalPages={totalPages}
                    onPageChange={handlePageChange}
                  />
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  )
}

function SearchEmptyState({ query, onClearSearch }: { query: string; onClearSearch: () => void }) {
  return (
    <EmptyState
      icon={
        <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      }
      title={`No results for "${query}"`}
      description="We couldn&apos;t find any products matching your search. Try different keywords or browse our categories."
      action={{
        label: 'Clear Search',
        onClick: onClearSearch,
        variant: 'outline',
      }}
    />
  )
}