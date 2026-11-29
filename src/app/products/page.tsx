import { Metadata } from 'next'
import { ProductsPage } from '@/components/products/ProductsPage'
import { productApi } from '@/lib/api/product-api'
import { getCategoryTree } from '@/lib/data/categories'
import { productApi as productApiInstance } from '@/lib/api/product-api'

export const metadata: Metadata = {
  title: 'All Products',
  description: 'Browse our complete collection of premium clothing, shoes, accessories, and home essentials.',
}

interface ProductsPageProps {
  searchParams: Promise<{
    category?: string
    subcategory?: string
    brand?: string
    sort?: string
    page?: string
    q?: string
  }>
}

export default async function ProductsPageWrapper({ searchParams }: ProductsPageProps) {
  const params = await searchParams
  const category = params.category
  const subcategory = params.subcategory
  const brand = params.brand
  const sort = (params.sort as 'newest' | 'price-asc' | 'price-desc' | 'popularity' | 'rating') || 'newest'
  const page = parseInt(params.page || '1')
  const search = params.q

  const [categories, brands, productsResponse] = await Promise.all([
    getCategoryTree(),
    productApiInstance.getBrands(),
    productApi.getProducts({
      categories: category ? [category, ...(subcategory ? [subcategory] : [])] : undefined,
      brands: brand ? [brand] : undefined,
      sortBy: sort,
      page,
      limit: 24,
      search,
    }),
  ])

  return (
    <ProductsPage
      initialProducts={productsResponse.products}
      initialTotal={productsResponse.total}
      initialPage={productsResponse.page}
      initialTotalPages={productsResponse.totalPages}
      categories={categories}
      brands={brands.map(brand => brand.name)}
      activeCategory={category}
      activeSubcategory={subcategory}
      activeBrand={brand}
      activeSort={sort}
      searchQuery={search}
    />
  )
}