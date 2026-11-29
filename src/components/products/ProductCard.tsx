'use client'

import Image from 'next/image'
import { Heart, Eye, Plus } from 'lucide-react'
import Link from 'next/link'
import { cn } from '@/lib/utils/cn'
import { calculateDiscount } from '@/lib/utils/format'
import { PriceDisplay } from '@/components/common/PriceDisplay'
import { RatingStars } from '@/components/common/RatingStars'
import { useCartStore } from '@/lib/store/cart-store'
import { useWishlistStore } from '@/lib/store/wishlist-store'
import type { Product } from '@/types/product'
import { showToast } from '@/components/common/Toast'

interface ProductCardProps {
  product: Product
  variant?: 'default' | 'compact' | 'featured'
  showQuickView?: boolean
  className?: string
}

export function ProductCard({ product, variant = 'default', showQuickView = true, className }: ProductCardProps) {
  const { addItem } = useCartStore()
  const { toggleWishlist, isInWishlist } = useWishlistStore()
  const inWishlist = isInWishlist(product.id)

  const hasDiscount = product.originalPrice !== undefined && product.originalPrice > product.price
  const discount = hasDiscount && product.originalPrice !== undefined ? calculateDiscount(product.originalPrice, product.price) : 0

  const primaryImage = product.images.find(img => img.isPrimary) || product.images[0]

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    await addItem(product, 1, {})
    showToast(`${product.name} added to cart`, { type: 'success' })
  }

  const handleToggleWishlist = async (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    const added = await toggleWishlist(product)
    showToast(added ? `Added to wishlist` : `Removed from wishlist`, { type: added ? 'success' : 'info' })
  }

  const handleQuickView = (e: React.MouseEvent) => {
    e.preventDefault()
    e.stopPropagation()
    // Quick view will be handled by parent component
    window.dispatchEvent(new CustomEvent('quick-view', { detail: { product } }))
  }

  if (variant === 'compact') {
    return (
      <Link href={`/products/${product.slug}`} className="flex gap-4 group">
        <div className="relative w-20 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-primary-100">
          <Image
            src={primaryImage.url}
            alt={primaryImage.alt}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="80px"
          />
        </div>
        <div className="flex-1 min-w-0 flex flex-col justify-between">
          <div>
            <p className="text-xs text-primary-500 uppercase tracking-wide">{product.category}</p>
            <h4 className="font-medium text-primary-900 truncate group-hover:text-accent-600 transition-colors">{product.name}</h4>
            <PriceDisplay price={product.price} originalPrice={product.originalPrice} size="sm" />
          </div>
        </div>
      </Link>
    )
  }

  return (
    <article className={cn('group relative flex flex-col h-full bg-white', className)}>
      <div className="relative aspect-[3/4] overflow-hidden bg-primary-50">
        <Link href={`/products/${product.slug}`} className="block h-full" aria-label={`View ${product.name}`}>
          <Image
            src={primaryImage.url}
            alt={primaryImage.alt}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 20vw"
          />
        </Link>

        {hasDiscount && (
          <span className="absolute top-3 left-3 bg-accent-600 text-white text-xs font-semibold px-2 py-1 rounded-full">
            -{discount}%
          </span>
        )}

        {product.newArrival && (
          <span className="absolute top-3 right-3 bg-primary-900 text-white text-xs font-semibold px-2 py-1 rounded-full">
            New
          </span>
        )}

        <div className="absolute bottom-3 left-3 right-3 flex gap-2 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
          {showQuickView && (
            <button
              onClick={handleQuickView}
              className="flex-1 btn-quickview"
              aria-label={`Quick view ${product.name}`}
            >
              <Eye className="w-5 h-5" />
            </button>
            )}
          <button
            onClick={handleAddToCart}
            className="flex-1 btn-add-cart"
            aria-label={`Add ${product.name} to cart`}
          >
            <Plus className="w-5 h-5" />
          </button>
          <button
            onClick={handleToggleWishlist}
            className="btn-wishlist"
            aria-label={inWishlist ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
            aria-pressed={inWishlist}
          >
            <Heart className={cn('w-5 h-5', inWishlist ? 'fill-accent-500 text-accent-500' : 'text-white')} />
          </button>
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col">
        <p className="text-xs text-primary-500 uppercase tracking-wide mb-1">{product.category}{product.subCategory && ` / ${product.subCategory}`}</p>
        <Link href={`/products/${product.slug}`}>
          <h3 className="font-medium text-primary-900 mb-1 line-clamp-2 group-hover:text-accent-600 transition-colors">{product.name}</h3>
        </Link>
        <p className="text-sm text-primary-500 mb-2 truncate">{product.brand}</p>

        <div className="flex items-center justify-between mt-auto">
          <div className="flex items-center gap-1">
            <RatingStars rating={product.rating} size="sm" showValue />
          </div>
          <PriceDisplay price={product.price} originalPrice={product.originalPrice} size="md" />
        </div>
      </div>
    </article>
  )
}

export function ProductCardFeatured({ product }: { product: Product }) {
  const { addItem } = useCartStore()
  const { toggleWishlist, isInWishlist } = useWishlistStore()
  const inWishlist = isInWishlist(product.id)

  const hasDiscount = product.originalPrice !== undefined && product.originalPrice > product.price
  const discount = hasDiscount && product.originalPrice !== undefined ? calculateDiscount(product.originalPrice, product.price) : 0

  const primaryImage = product.images.find(img => img.isPrimary) || product.images[0]

  return (
    <article className="group relative flex flex-col h-full bg-white">
      <div className="relative aspect-[4/5] overflow-hidden bg-primary-50">
        <Link href={`/products/${product.slug}`} className="block h-full" aria-label={`View ${product.name}`}>
          <Image
            src={primaryImage.url}
            alt={primaryImage.alt}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            priority
            sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        </Link>

        {(hasDiscount || product.newArrival) && (
          <div className="absolute top-4 left-4 flex flex-col gap-2">
            {hasDiscount && (
              <span className="bg-accent-600 text-white text-sm font-semibold px-3 py-1 rounded-full">
                -{discount}%
              </span>
            )}
            {product.newArrival && (
              <span className="bg-primary-900 text-white text-sm font-semibold px-3 py-1 rounded-full">
                New Arrival
              </span>
            )}
          </div>
        )}

        <div className="absolute bottom-4 left-4 right-4 flex gap-3 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
          <button
            onClick={(e) => {
              e.preventDefault()
              e.stopPropagation()
              window.dispatchEvent(new CustomEvent('quick-view', { detail: { product } }))
            }}
            className="flex-1 btn-quickview lg:btn-quickview"
            aria-label={`Quick view ${product.name}`}
          >
            <span className="hidden lg:inline-flex items-center gap-2">
              <Eye className="w-4 h-4" />
              Quick View
            </span>
            <span className="lg:hidden"><Eye className="w-5 h-5" /></span>
          </button>
          <button
            onClick={async (e) => {
              e.preventDefault()
              e.stopPropagation()
              await addItem(product, 1, {})
              showToast(`${product.name} added to cart`, { type: 'success' })
            }}
            className="flex-1 btn-add-cart lg:btn-add-cart"
            aria-label={`Add ${product.name} to cart`}
          >
            <span className="hidden lg:inline-flex items-center gap-2">
              <Plus className="w-4 h-4" />
              Add to Cart
            </span>
            <span className="lg:hidden"><Plus className="w-5 h-5" /></span>
          </button>
          <button
            onClick={async (e) => {
              e.preventDefault()
              e.stopPropagation()
              const added = await toggleWishlist(product)
              showToast(added ? `Added to wishlist` : `Removed from wishlist`, { type: added ? 'success' : 'info' })
            }}
            className="btn-wishlist"
            aria-label={inWishlist ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
            aria-pressed={inWishlist}
          >
            <Heart className={cn('w-5 h-5', inWishlist ? 'fill-accent-500 text-accent-500' : 'text-white')} />
          </button>
        </div>
      </div>

      <div className="p-5 flex-1 flex flex-col">
        <p className="text-xs text-primary-500 uppercase tracking-wide mb-1">{product.category}</p>
        <Link href={`/products/${product.slug}`}>
          <h3 className="text-lg font-medium text-primary-900 mb-1 line-clamp-2 group-hover:text-accent-600 transition-colors">{product.name}</h3>
        </Link>
        <p className="text-sm text-primary-500 mb-3">{product.brand}</p>

        <div className="flex items-center justify-between mb-3">
          <RatingStars rating={product.rating} size="sm" showValue />
        </div>

        <div className="flex items-center justify-between mt-auto">
          <PriceDisplay price={product.price} originalPrice={product.originalPrice} size="lg" showDiscount />
        </div>
      </div>
    </article>
  )
}
