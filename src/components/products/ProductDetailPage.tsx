'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { ChevronRight, Star, Truck, RotateCcw, Shield, Heart, ShoppingBag, Share2 } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import { calculateDiscount } from '@/lib/utils/format'
import { PriceDisplay } from '@/components/common/PriceDisplay'
import { RatingStars } from '@/components/common/RatingStars'
import { QuantitySelector } from '@/components/common/QuantitySelector'
import { Button } from '@/components/common/Button'
import { ProductGallery } from './ProductGallery'
import { ProductCard } from './ProductCard'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/common/Tabs'
import { useCartStore } from '@/lib/store/cart-store'
import { useWishlistStore } from '@/lib/store/wishlist-store'
import { useRecentlyViewedStore } from '@/lib/store/recently-viewed-store'
import { showToast } from '@/components/common/Toast'
import type { Product } from '@/types/product'

interface ProductDetailPageProps {
  product: Product
  relatedProducts: Product[]
  categories: import('@/types/product').Category[]
}

export function ProductDetailPage({ product, relatedProducts }: ProductDetailPageProps) {
  const { addItem } = useCartStore()
  const { toggleWishlist, isInWishlist } = useWishlistStore()
  const { addItem: addRecentlyViewed } = useRecentlyViewedStore()
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({})
  const [reviews, setReviews] = useState<import('@/types/product').Review[]>([])
  const [reviewStats, setReviewStats] = useState<{ totalReviews: number; averageRating: number; ratingDistribution: { stars: number; count: number; percentage: number }[] }>({
    totalReviews: 0,
    averageRating: 0,
    ratingDistribution: [],
  })

  const inWishlist = isInWishlist(product.id)
  const hasDiscount = product.originalPrice !== undefined && product.originalPrice > product.price
  const discount = hasDiscount && product.originalPrice !== undefined ? calculateDiscount(product.originalPrice, product.price) : 0

  const variantGroups = product.variants.reduce((acc, variant) => {
    if (!acc[variant.name]) acc[variant.name] = []
    if (!acc[variant.name].includes(variant.value)) acc[variant.name].push(variant.value)
    return acc
  }, {} as Record<string, string[]>)

  useEffect(() => {
    addRecentlyViewed(product.id)
    // Fetch reviews and stats
    fetch(`/api/reviews?productId=${product.id}`)
      .then(res => res.json())
      .then(data => {
        setReviews(data.reviews || [])
        setReviewStats(data.stats || { totalReviews: 0, averageRating: 0, ratingDistribution: [] })
      })
      .catch(() => {})
  }, [product.id, addRecentlyViewed])

  const handleVariantSelect = (name: string, value: string) => {
    setSelectedVariants(prev => ({ ...prev, [name]: value }))
  }

  const handleAddToCart = async () => {
    await addItem(product, quantity, selectedVariants)
    showToast(`${product.name} added to cart`, { type: 'success' })
  }

  const handleBuyNow = async () => {
    await addItem(product, quantity, selectedVariants)
    showToast(`Proceeding to checkout with ${product.name}`, { type: 'success' })
    window.location.href = '/checkout'
  }

  const handleToggleWishlist = async () => {
    const added = await toggleWishlist(product)
    showToast(added ? `Added to wishlist` : `Removed from wishlist`, { type: added ? 'success' : 'info' })
  }

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: product.name,
        text: product.shortDescription || product.description.slice(0, 200),
        url: window.location.href,
      })
    } else {
      navigator.clipboard.writeText(window.location.href)
      showToast('Link copied to clipboard', { type: 'success' })
    }
  }

  const breadcrumbs = [
    { name: 'Home', href: '/' },
    { name: 'Shop', href: '/products' },
    { name: product.category.charAt(0).toUpperCase() + product.category.slice(1), href: `/categories/${product.category}` },
    { name: product.name, href: '#' },
  ]

  return (
    <div className="py-8 lg:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.nav
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-2 text-sm text-primary-500 mb-8"
          aria-label="Breadcrumb"
        >
          <ol className="flex items-center gap-2 flex-wrap">
            {breadcrumbs.map((crumb, index) => (
              <li key={crumb.href} className="flex items-center gap-2">
                {index > 0 && <ChevronRight className="w-4 h-4 text-primary-300" />}
                {crumb.href !== '#' ? (
                  <Link href={crumb.href} className="hover:text-primary-900 transition-colors">
                    {crumb.name}
                  </Link>
                ) : (
                  <span className="text-primary-900 font-medium truncate max-w-[200px]">{crumb.name}</span>
                )}
              </li>
            ))}
          </ol>
        </motion.nav>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12"
        >
          <div className="space-y-6">
            <ProductGallery images={product.images} initialIndex={selectedImageIndex} />

            <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide" role="list" aria-label="Product images">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImageIndex(index)}
                  className={cn(
                    'relative flex-shrink-0 w-20 h-24 rounded-lg overflow-hidden border-2 transition-all',
                    index === selectedImageIndex
                      ? 'border-accent-500'
                      : 'border-transparent hover:border-primary-200'
                  )}
                  aria-label={`View image ${index + 1}`}
                  aria-current={index === selectedImageIndex ? 'true' : 'false'}
                  role="listitem"
                >
                  <Image
                    src={image.url}
                    alt={image.alt}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <p className="text-xs text-primary-500 uppercase tracking-wide mb-1">{product.category}</p>
                <h1 className="font-display font-medium tracking-tight text-primary-900 text-display-sm lg:text-display-md mb-3">
                  {product.name}
                </h1>
                <p className="text-primary-500 mb-4">{product.brand}</p>

                <div className="flex items-center gap-4 mb-4">
                  <RatingStars rating={product.rating} size="md" showValue />
                  <span className="text-sm text-primary-500">({product.reviewCount} reviews)</span>
                </div>

                <div className="flex items-baseline gap-3 mb-4 flex-wrap">
                  <PriceDisplay price={product.price} originalPrice={product.originalPrice} size="xl" />
                  {hasDiscount && (
                    <span className="bg-accent-50 text-accent-600 text-sm font-semibold px-3 py-1 rounded-full self-center">
                      Save {discount}%
                    </span>
                  )}
                </div>

                {product.newArrival && (
                  <span className="inline-block px-3 py-1 rounded-full bg-primary-900 text-white text-sm font-medium mb-4">
                    New Arrival
                  </span>
                )}
              </div>

              <div className="flex items-center gap-2 flex-shrink-0">
                <button
                  onClick={handleToggleWishlist}
                  className={cn(
                    'p-3 rounded-lg border-2 transition-colors',
                    inWishlist
                      ? 'border-accent-500 bg-accent-50 text-accent-600'
                      : 'border-primary-200 text-primary-600 hover:border-primary-300 hover:bg-primary-50'
                  )}
                  aria-pressed={inWishlist}
                  aria-label={inWishlist ? 'Remove from wishlist' : 'Add to wishlist'}
                >
                  <Heart className={cn('w-5 h-5', inWishlist ? 'fill-current' : '')} />
                </button>
                <button
                  onClick={handleShare}
                  className="p-3 rounded-lg border-2 border-primary-200 text-primary-600 hover:border-primary-300 hover:bg-primary-50 transition-colors"
                  aria-label="Share product"
                >
                  <Share2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="border-t border-primary-100 pt-6">
              <p className="text-primary-600 leading-relaxed mb-6">{product.description}</p>

              {Object.keys(variantGroups).length > 0 && (
                <div className="space-y-5 mb-6">
                  {Object.entries(variantGroups).map(([name, values]) => (
                    <div key={name}>
                      <label className="block text-sm font-medium text-primary-900 mb-3">{name}</label>
                      <div className="flex flex-wrap gap-2">
                        {values.map(value => {
                          const variant = product.variants.find(v => v.name === name && v.value === value)
                          const isOutOfStock = variant && variant.stock === 0
                          return (
                            <button
                              key={value}
                              onClick={() => !isOutOfStock && handleVariantSelect(name, value)}
                              disabled={isOutOfStock}
                              className={cn(
                                'px-4 py-2 rounded-lg border-2 text-sm font-medium transition-all',
                                selectedVariants[name] === value
                                  ? 'border-accent-500 bg-accent-50 text-accent-700'
                                  : isOutOfStock
                                  ? 'border-primary-200 text-primary-300 bg-primary-50 cursor-not-allowed line-through'
                                  : 'border-primary-200 text-primary-900 hover:border-primary-300 hover:bg-primary-50'
                              )}
                              aria-pressed={selectedVariants[name] === value}
                              aria-disabled={isOutOfStock}
                            >
                              {value}
                              {isOutOfStock && <span className="ml-1 text-xs">(Out of stock)</span>}
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div className="flex items-center gap-4 mb-6 border-t border-primary-100 pt-6">
                <QuantitySelector value={quantity} onChange={setQuantity} max={product.stock} size="lg" />
                <div className={cn('text-sm', product.stock > 0 ? 'text-primary-600' : 'text-primary-500')}>
                  {product.stock > 0 ? `Only ${product.stock} left in stock` : 'Out of stock'}
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3 mb-6">
                <Button
                  size="xl"
                  fullWidth
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                >
                  <ShoppingBag className="w-5 h-5 mr-2" />
                  Add to Cart
                </Button>
                <Button
                  variant="outline"
                  size="xl"
                  fullWidth
                  onClick={handleBuyNow}
                  disabled={product.stock === 0}
                >
                  Buy Now
                </Button>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-primary-100 text-sm text-primary-600">
                <div className="flex items-center gap-2">
                  <Truck className="w-5 h-5 text-primary-400 flex-shrink-0" />
                  <span>Free shipping over $500</span>
                </div>
                <div className="flex items-center gap-2">
                  <RotateCcw className="w-5 h-5 text-primary-400 flex-shrink-0" />
                  <span>30-day free returns</span>
                </div>
                <div className="flex items-center gap-2">
                  <Shield className="w-5 h-5 text-primary-400 flex-shrink-0" />
                  <span>2-year warranty</span>
                </div>
              </div>
            </div>

            <Tabs
              defaultValue="description"
              className="border-t border-primary-100 pt-6"
            >
              <TabsList className="gap-1">
                <TabsTrigger value="description">Description</TabsTrigger>
                <TabsTrigger value="specifications">Specifications</TabsTrigger>
                <TabsTrigger value="shipping">Shipping & Returns</TabsTrigger>
                <TabsTrigger value="reviews">Reviews ({product.reviewCount})</TabsTrigger>
              </TabsList>

              <TabsContent value="description" className="pt-6">
                <div className="prose prose-primary max-w-none">
                  <p className="text-primary-600 leading-relaxed">{product.description}</p>
                </div>
              </TabsContent>

              <TabsContent value="specifications" className="pt-6">
                <dl className="divide-y divide-primary-100">
                  {product.specifications.map((spec, index) => (
                    <div key={index} className="py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                      <dt className="font-medium text-primary-900">{spec.name}</dt>
                      <dd className="text-primary-600">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </TabsContent>

              <TabsContent value="shipping" className="pt-6">
                <div className="space-y-6 text-primary-600">
                  <div>
                    <h4 className="font-medium text-primary-900 mb-3">Shipping</h4>
                    <ul className="space-y-2 list-disc list-inside">
                      <li>Free standard shipping on orders over $500</li>
                      <li>Standard shipping: 3-5 business days ($15)</li>
                      <li>Express shipping: 1-2 business days ($25)</li>
                      <li>International shipping available (rates vary)</li>
                      <li>Orders placed before 2 PM EST ship same day</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium text-primary-900 mb-3">Returns & Exchanges</h4>
                    <ul className="space-y-2 list-disc list-inside">
                      <li>30-day free returns on all full-price items</li>
                      <li>Items must be unworn, unwashed, with original tags</li>
                      <li>Prepaid return label provided for US orders</li>
                      <li>Refunds processed within 5-10 business days</li>
                      <li>Final sale items cannot be returned</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="font-medium text-primary-900 mb-3">Care Instructions</h4>
                    <p>Please refer to the care label on each garment. Most items benefit from professional cleaning to maintain quality and longevity.</p>
                  </div>
                </div>
              </TabsContent>

              <TabsContent value="reviews" className="pt-6">
                <ReviewsSection
                  productId={product.id}
                  reviewCount={product.reviewCount}
                  reviews={reviews}
                  stats={reviewStats}
                />
              </TabsContent>
            </Tabs>
          </div>
        </motion.div>

        {relatedProducts.length > 0 && (
          <motion.section
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
            className="mt-16 lg:mt-24"
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="font-display font-medium tracking-tight text-primary-900 text-display-sm lg:text-display-md">
                You May Also Like
              </h2>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 text-primary-900 font-medium hover:text-accent-600 transition-colors"
              >
                View All
                <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
            <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4">
              {relatedProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: index * 0.06, ease: [0.4, 0, 0.2, 1] }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          </motion.section>
        )}
      </div>
    </div>
  )
}

function ReviewsSection({
  productId,
  reviewCount,
  reviews,
  stats,
}: {
  productId: string
  reviewCount: number
  reviews: import('@/types/product').Review[]
  stats: { totalReviews: number; averageRating: number; ratingDistribution: { stars: number; count: number; percentage: number }[] }
}) {
  const [sortBy, setSortBy] = useState<'newest' | 'highest' | 'lowest' | 'helpful'>('newest')

  const sortedReviews = [...reviews].sort((a, b) => {
    switch (sortBy) {
      case 'highest':
        return b.rating - a.rating
      case 'lowest':
        return a.rating - b.rating
      case 'helpful':
        return b.helpful - a.helpful
      default:
        return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()
    }
  })

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1">
          <div className="bg-primary-50 rounded-2xl p-6 lg:p-8">
            <div className="text-center">
              <div className="text-5xl lg:text-6xl font-display font-bold text-primary-900 mb-2">
                {stats.averageRating.toFixed(1)}
              </div>
              <div className="flex items-center justify-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={cn('w-6 h-6', i < Math.floor(stats.averageRating) ? 'fill-accent-500 text-accent-500' : 'text-primary-200')}
                  />
                ))}
              </div>
              <p className="text-primary-500 text-sm">{stats.totalReviews} reviews</p>
            </div>

            <div className="mt-8 space-y-3">
              {stats.ratingDistribution.map(item => (
                <div key={item.stars} className="flex items-center gap-3">
                  <span className="text-sm text-primary-900 w-8">{item.stars}★</span>
                  <div className="flex-1 h-2 bg-primary-200 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-accent-500 rounded-full transition-all duration-500"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                  <span className="text-sm text-primary-500 w-12 text-right">{item.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-display font-medium text-primary-900 text-lg">Customer Reviews</h3>
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value as typeof sortBy)}
              className="px-4 py-2 rounded-lg border border-primary-200 bg-white text-sm text-primary-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
            >
              <option value="newest">Most Recent</option>
              <option value="highest">Highest Rating</option>
              <option value="lowest">Lowest Rating</option>
              <option value="helpful">Most Helpful</option>
            </select>
          </div>

          <div className="space-y-6">
            {sortedReviews.length > 0 ? (
              sortedReviews.map(review => (
                <ReviewCard key={review.id} review={review} />
              ))
            ) : (
              <div className="text-center py-12">
                <p className="text-primary-500">No reviews yet. Be the first to review this product!</p>
              </div>
            )}
          </div>

          {sortedReviews.length < reviewCount && (
            <div className="text-center mt-8">
              <Button variant="outline" size="lg" onClick={() => window.location.href = `/products/${productId}#reviews`}>
                Load More Reviews
              </Button>
            </div>
          )}
        </div>
      </div>

      <div className="border-t border-primary-100 pt-6">
        <Button variant="outline" size="lg" onClick={() => window.location.href = `/products/${productId}#write-review`}>
          Write a Review
        </Button>
      </div>
    </div>
  )
}

function ReviewCard({ review }: { review: import('@/types/product').Review }) {
  return (
    <article className="bg-primary-50 rounded-2xl p-6">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="flex items-center gap-3">
          {review.userAvatar && (
            <img src={review.userAvatar} alt="" className="w-10 h-10 rounded-full object-cover" />
          )}
          <div>
            <p className="font-medium text-primary-900">{review.userName}</p>
            <p className="text-sm text-primary-500">{new Date(review.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
          </div>
        </div>
        {review.verified && (
          <span className="flex items-center gap-1 text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full">
            Verified Purchase
          </span>
        )}
      </div>

      <div className="flex items-center gap-1 mb-3">
        {[...Array(5)].map((_, i) => (
          <Star
            key={i}
            className={cn('w-5 h-5', i < review.rating ? 'fill-accent-500 text-accent-500' : 'text-primary-200')}
          />
        ))}
      </div>

      <h4 className="font-medium text-primary-900 mb-2">{review.title}</h4>
      <p className="text-primary-600 leading-relaxed">{review.comment}</p>

      <div className="mt-4 flex items-center gap-4 text-sm text-primary-500">
        <button className="flex items-center gap-1 hover:text-primary-900 transition-colors">
          <span>{review.helpful}</span> Helpful
        </button>
        <button className="flex items-center gap-1 hover:text-primary-900 transition-colors">
          Report
        </button>
      </div>
    </article>
  )
}
