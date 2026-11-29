export interface ProductVariant {
  id: string
  name: 'size' | 'color' | 'pattern' | 'buckle' | 'fragrance'
  value: string
  price?: number
  stock: number
}

export interface ProductSpecification {
  name: string
  value: string
}

export interface ProductImage {
  id: string
  url: string
  alt: string
  isPrimary?: boolean
}

export interface Product {
  id: string
  name: string
  slug: string
  description: string
  shortDescription?: string
  price: number
  originalPrice?: number
  discount?: number
  images: ProductImage[]
  category: string
  subCategory?: string
  brand: string
  rating: number
  reviewCount: number
  stock: number
  variants: ProductVariant[]
  specifications: ProductSpecification[]
  tags: string[]
  featured: boolean
  trending: boolean
  newArrival: boolean
  bestSeller: boolean
  createdAt: string
  updatedAt: string
}

export interface Category {
  id: string
  name: string
  slug: string
  description?: string
  image: string
  parentId?: string
  children?: Category[]
  productCount: number
  featured: boolean
  order: number
}

export interface Brand {
  id: string
  name: string
  slug: string
  logo: string
  description?: string
  productCount: number
}

export interface ProductFilter {
  categories?: string[]
  brands?: string[]
  priceRange?: [number, number]
  rating?: number
  inStock?: boolean
  tags?: string[]
  sortBy?: 'newest' | 'price-asc' | 'price-desc' | 'popularity' | 'rating'
  page?: number
  limit?: number
  search?: string
}

export interface ProductResponse {
  products: Product[]
  total: number
  page: number
  limit: number
  totalPages: number
}

export interface Review {
  id: string
  productId: string
  userId: string
  userName: string
  userAvatar?: string
  rating: number
  title: string
  comment: string
  verified: boolean
  helpful: number
  createdAt: string
}

export interface Collection {
  id: string
  name: string
  slug: string
  description: string
  image: string
  productIds: string[]
  featured: boolean
}