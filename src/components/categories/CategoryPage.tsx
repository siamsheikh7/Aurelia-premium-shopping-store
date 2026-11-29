'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Grid, List, Filter } from 'lucide-react'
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

interface CategoryPageProps {
  category: Category
  products: Product[]
  totalProducts: number
  categories: Category[]
}

export function CategoryPage({ category, products: initialProducts, totalProducts, categories }: CategoryPageProps) {
  const [products, setProducts] = useState<Product[]>(initialProducts)
  const [total, setTotal] = useState(totalProducts)
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(Math.ceil(totalProducts / 24))
  const [isLoading, setIsLoading] = useState(false)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [filters, setFilters] = useState({
    categories: [] as string[],
    brands: [] as string[],
    priceRange: [0, 2500] as [number, number],
    rating: 0,
    inStock: false,
  })
  const [sortBy, setSortBy] = useState<'newest' | 'price-asc' | 'price-desc' | 'popularity' | 'rating'>('newest')

  const hasActiveFilters = filters.categories.length > 0 || filters.brands.length > 0 ||
    filters.priceRange[0] > 0 || filters.priceRange[1] < 2500 ||
    filters.rating > 0 || filters.inStock

  const fetchProducts = async (newPage = 1) => {
    setIsLoading(true)
    try {
      const params = new URLSearchParams()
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
          <nav className="flex items-center gap-2 text-sm text-primary-500 mb-4" aria-label="Breadcrumb">
            <Link href="/" className="hover:text-primary-900 transition-colors">Home</Link>
            <span>/</span>
            <Link href="/categories" className="hover:text-primary-900 transition-colors">Categories</Link>
            {category.parentId && (
              <>
                <span>/</span>
                <Link
                  href={`/categories/${categories.find(c => c.children?.some(sc => sc.id === category.id))?.slug}`}
                  className="hover:text-primary-900 transition-colors"
                >
                  {categories.find(c => c.children?.some(sc => sc.id === category.id))?.name}
                </Link>
              </>
            )}
            <span>/</span>
            <span className="text-primary-900">{category.name}</span>
          </nav>

          <h1 className="font-display font-medium tracking-tight text-primary-900 text-display-sm lg:text-display-md mb-2">
            {category.name}
          </h1>
          {category.description && (
            <p className="text-primary-600 mb-4 max-w-2xl">{category.description}</p>
          )}
          <p className="text-primary-600">
            {total} {total === 1 ? 'product' : 'products'} found
            {hasActiveFilters && <span className="ml-2">· filters applied</span>}
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-8">
          <ProductFilters
            categories={category.children || [category]}
            brands={['AURELIA', 'MAISON VERDI', 'AURUM', 'CALZATURA', 'KAIHARA', 'AURELIA PERFORMANCE', 'AURELIA HOME']}
            activeFilters={filters}
            onFilterChange={handleFilterChange}
            onClearFilters={handleClearFilters}
            hasActiveFilters={hasActiveFilters}
            productCount={total}
          />

          <div className="lg:hidden">
            <Button variant="outline" fullWidth>
              <Filter className="w-4 h-4 mr-2" />
              Filters {hasActiveFilters && (
                <span className="ml-2 px-2 py-0.5 text-xs font-semibold bg-accent-500 text-white rounded-full">
                  Active
                </span>
              )}
            </Button>
          </div>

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
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4" />
                    </svg>
                  }
                  title="No products available"
                  description="We couldn&apos;t find any products matching your criteria."
                  action={{
                    label: 'Clear All Filters',
                    onClick: handleClearFilters,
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
      </div>
    </div>
  )
}