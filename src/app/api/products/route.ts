import { NextRequest, NextResponse } from 'next/server'
import { productApi } from '@/lib/api/product-api'
import type { ProductFilter } from '@/types/product'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams

    const category = searchParams.get('category')
    const brand = searchParams.get('brand')
    const minPrice = searchParams.get('minPrice')
    const maxPrice = searchParams.get('maxPrice')
    const rating = searchParams.get('rating')
    const inStock = searchParams.get('inStock')
    const requestedSort = searchParams.get('sort')
    const validSorts = ['newest', 'price-asc', 'price-desc', 'popularity', 'rating'] as const
    const sort = validSorts.includes(requestedSort as typeof validSorts[number])
      ? requestedSort as typeof validSorts[number]
      : 'newest'
    const page = Math.max(1, parseInt(searchParams.get('page') || '1', 10) || 1)
    const limit = Math.min(100, Math.max(1, parseInt(searchParams.get('limit') || '24', 10) || 24))
    const q = searchParams.get('q')

    const filters: ProductFilter = {}

    if (category) filters.categories = [category]
    if (brand) filters.brands = [brand]
    if (minPrice || maxPrice) {
      filters.priceRange = [
        minPrice ? parseInt(minPrice) : 0,
        maxPrice ? parseInt(maxPrice) : 2500,
      ]
    }
    if (rating) filters.rating = parseInt(rating)
    if (inStock === 'true') filters.inStock = true
    if (q) filters.search = q

    filters.sortBy = sort
    filters.page = page
    filters.limit = limit

    const result = await productApi.getProducts(filters)

    return NextResponse.json(result)
  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch products' },
      { status: 500 }
    )
  }
}