import type { Product, ProductFilter, ProductResponse, Category, Brand, Review } from '@/types/product'
import { products, getProductById, getProductBySlug, getProductsByCategory, getFeaturedProducts, getTrendingProducts, getNewArrivals, getBestSellingProducts, getRelatedProducts, searchProducts } from '@/lib/data/products'
import { getCategoryBySlug, getTopLevelCategories, getAllCategoriesFlat, getCategoryTree } from '@/lib/data/categories'
import { getReviewsByProductId, getReviewStats } from '@/lib/data/reviews'
import { getCollectionBySlug, getFeaturedCollections, getAllCollections } from '@/lib/data/collections'

const SIMULATED_DELAY = 300

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms))

export const productApi = {
  async getProducts(filter: ProductFilter = {}): Promise<ProductResponse> {
    await delay(SIMULATED_DELAY)

    let filtered = [...products]

    if (filter.categories && filter.categories.length > 0) {
      filtered = filtered.filter(p => filter.categories!.includes(p.category) || (p.subCategory && filter.categories!.includes(p.subCategory)))
    }

    if (filter.brands && filter.brands.length > 0) {
      filtered = filtered.filter(p => filter.brands!.includes(p.brand))
    }

    if (filter.priceRange) {
      const [min, max] = filter.priceRange
      filtered = filtered.filter(p => p.price >= min && p.price <= max)
    }

    if (filter.rating) {
      filtered = filtered.filter(p => p.rating >= filter.rating!)
    }

    if (filter.inStock) {
      filtered = filtered.filter(p => p.stock > 0)
    }

    if (filter.tags && filter.tags.length > 0) {
      filtered = filtered.filter(p => filter.tags!.some(tag => p.tags.includes(tag)))
    }

    if (filter.search) {
      const query = filter.search.toLowerCase()
      filtered = filtered.filter(p =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query) ||
        p.brand.toLowerCase().includes(query) ||
        p.category.toLowerCase().includes(query) ||
        (p.subCategory?.toLowerCase().includes(query) ?? false)
      )
    }

    switch (filter.sortBy) {
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price)
        break
      case 'popularity':
        filtered.sort((a, b) => b.reviewCount - a.reviewCount)
        break
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating)
        break
      case 'newest':
      default:
        filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
        break
    }

    const page = filter.page || 1
    const limit = filter.limit || 12
    const total = filtered.length
    const totalPages = Math.ceil(total / limit)
    const start = (page - 1) * limit
    const paginatedProducts = filtered.slice(start, start + limit)

    return {
      products: paginatedProducts,
      total,
      page,
      limit,
      totalPages,
    }
  },

  async getProductBySlug(slug: string): Promise<Product | null> {
    await delay(SIMULATED_DELAY)
    const product = getProductBySlug(slug)
    return product || null
  },

  async getProductById(id: string): Promise<Product | null> {
    await delay(SIMULATED_DELAY)
    const product = getProductById(id)
    return product || null
  },

  async getFeaturedProducts(limit = 8): Promise<Product[]> {
    await delay(SIMULATED_DELAY)
    return getFeaturedProducts().slice(0, limit)
  },

  async getTrendingProducts(limit = 8): Promise<Product[]> {
    await delay(SIMULATED_DELAY)
    return getTrendingProducts().slice(0, limit)
  },

  async getNewArrivals(limit = 8): Promise<Product[]> {
    await delay(SIMULATED_DELAY)
    return getNewArrivals().slice(0, limit)
  },

  async getBestSellingProducts(limit = 8): Promise<Product[]> {
    await delay(SIMULATED_DELAY)
    return getBestSellingProducts().slice(0, limit)
  },

  async getProductsByCategory(category: string, limit = 8): Promise<Product[]> {
    await delay(SIMULATED_DELAY)
    return getProductsByCategory(category).slice(0, limit)
  },

  async getRelatedProducts(productId: string, category: string, limit = 4): Promise<Product[]> {
    await delay(SIMULATED_DELAY)
    return getRelatedProducts(productId, category, limit)
  },

  async searchProducts(query: string, limit = 10): Promise<Product[]> {
    await delay(SIMULATED_DELAY)
    return searchProducts(query).slice(0, limit)
  },

  async getCategories(): Promise<Category[]> {
    await delay(SIMULATED_DELAY)
    return getCategoryTree()
  },

  async getCategoryBySlug(slug: string): Promise<Category | null> {
    await delay(SIMULATED_DELAY)
    const category = getCategoryBySlug(slug)
    return category || null
  },

  async getTopLevelCategories(): Promise<Category[]> {
    await delay(SIMULATED_DELAY)
    return getTopLevelCategories()
  },

  async getAllCategoriesFlat(): Promise<Category[]> {
    await delay(SIMULATED_DELAY)
    return getAllCategoriesFlat()
  },

  async getBrands(): Promise<Brand[]> {
    await delay(SIMULATED_DELAY)
    const brandMap = new Map<string, Brand>()
    products.forEach(p => {
      if (!brandMap.has(p.brand)) {
        brandMap.set(p.brand, {
          id: p.brand.toLowerCase().replace(/\s+/g, '-'),
          name: p.brand,
          slug: p.brand.toLowerCase().replace(/\s+/g, '-'),
          logo: `https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=100&h=100&fit=crop`,
          productCount: products.filter(pr => pr.brand === p.brand).length,
        })
      }
    })
    return Array.from(brandMap.values())
  },

  async getReviews(productId: string): Promise<Review[]> {
    await delay(SIMULATED_DELAY)
    return getReviewsByProductId(productId)
  },

  async getReviewStats(productId: string) {
    await delay(SIMULATED_DELAY)
    return getReviewStats(productId)
  },

  async getCollections(): Promise<Collection[]> {
    await delay(SIMULATED_DELAY)
    return getAllCollections()
  },

  async getFeaturedCollections(): Promise<Collection[]> {
    await delay(SIMULATED_DELAY)
    return getFeaturedCollections()
  },

  async getCollectionBySlug(slug: string) {
    await delay(SIMULATED_DELAY)
    return getCollectionBySlug(slug)
  },
}

type Collection = {
  id: string
  name: string
  slug: string
  description: string
  image: string
  productIds: string[]
  featured: boolean
}