
'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ShoppingBag, Heart } from 'lucide-react'

import { cn } from '@/lib/utils/cn'
import { calculateDiscount } from '@/lib/utils/format'
import { PriceDisplay } from '@/components/common/PriceDisplay'
import { RatingStars } from '@/components/common/RatingStars'
import { QuantitySelector } from '@/components/common/QuantitySelector'
import { Button } from '@/components/common/Button'
import { ProductGallery } from './ProductGallery'

import { useCartStore } from '@/lib/store/cart-store'
import { useWishlistStore } from '@/lib/store/wishlist-store'
import { useQuickViewStore } from '@/lib/store/quick-view-store'
import { showToast } from '@/components/common/Toast'

export function ProductQuickView() {
  const { product, isOpen, close } = useQuickViewStore()
  const { addItem } = useCartStore()
  const { toggleWishlist, isInWishlist } = useWishlistStore()

  const [selectedVariants, setSelectedVariants] = useState<Record<string, string>>({})
  const [quantity, setQuantity] = useState(1)
  const [selectedImageIndex, setSelectedImageIndex] = useState(0)

  const inWishlist = product ? isInWishlist(product.id) : false

  // Reset product selections whenever quick view opens
  useEffect(() => {
    if (!product || !isOpen) return

    setSelectedImageIndex(0)
    setQuantity(1)

    const initialVariants: Record<string, string> = {}

    product.variants.forEach((variant) => {
      if (!initialVariants[variant.name]) {
        initialVariants[variant.name] = variant.value
      }
    })

    setSelectedVariants(initialVariants)
  }, [product, isOpen])

  const handleVariantSelect = (name: string, value: string) => {
    setSelectedVariants((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleAddToCart = async () => {
    if (!product) return

    await addItem(product, quantity, selectedVariants)

    showToast(`${product.name} added to cart`, {
      type: 'success',
    })

    close()
  }

  const handleToggleWishlist = async () => {
    if (!product) return

    const added = await toggleWishlist(product)

    showToast(
      added ? 'Added to wishlist' : 'Removed from wishlist',
      { type: added ? 'success' : 'info' }
    )
  }

  const handleBuyNow = async () => {
    if (!product || product.stock <= 0) return

    await addItem(product, quantity, selectedVariants)

    showToast(`Proceeding to checkout with ${product.name}`, {
      type: 'success',
    })

    close()
    window.location.href = '/checkout'
  }

  const hasDiscount = Boolean(
    product?.originalPrice &&
    product.originalPrice > product.price
  )

  const discount =
    product && hasDiscount
      ? calculateDiscount(product.originalPrice!, product.price)
      : 0

  // Group product variants by name
  const variantGroups = product?.variants.reduce<
    Record<string, string[]>
  >((acc, variant) => {
    if (!acc[variant.name]) {
      acc[variant.name] = []
    }

    if (!acc[variant.name].includes(variant.value)) {
      acc[variant.name].push(variant.value)
    }

    return acc
  }, {})

  return (
    <AnimatePresence>
      {isOpen && product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={close}
          role="dialog"
          aria-modal="true"
          aria-labelledby="quick-view-title"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{
              duration: 0.25,
              ease: [0.4, 0, 0.2, 1],
            }}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close Button */}
            <button
              onClick={close}
              className="absolute right-4 top-4 z-10 rounded-full bg-white/90 p-2 text-primary-900 shadow-lg backdrop-blur-sm transition-colors hover:bg-white"
              aria-label="Close quick view"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2">

              {/* Product Gallery */}
              <div className="relative bg-primary-50 p-6 lg:p-8">
                <ProductGallery
                  images={product.images}
                  initialIndex={selectedImageIndex}
                />
              </div>

              {/* Product Information */}
              <div className="max-h-[90vh] overflow-y-auto p-6 lg:p-8">

                <p className="mb-1 text-xs uppercase tracking-wide text-primary-500">
                  {product.category}
                </p>

                <h2
                  id="quick-view-title"
                  className="mb-2 text-2xl font-semibold text-primary-900"
                >
                  {product.name}
                </h2>

                <p className="mb-4 text-primary-500">
                  {product.brand}
                </p>

                {/* Rating */}
                <div className="mb-4 flex items-center gap-3">
                  <RatingStars
                    rating={product.rating}
                    size="md"
                    showValue
                  />
                </div>

                {/* Price */}
                <div className="mb-6 flex items-baseline gap-3">
                  <PriceDisplay
                    price={product.price}
                    originalPrice={product.originalPrice}
                    size="xl"
                  />

                  {hasDiscount && (
                    <span className="rounded-full bg-accent-50 px-3 py-1 text-sm font-semibold text-accent-600">
                      Save {discount}%
                    </span>
                  )}
                </div>

                {/* Description */}
                <p className="mb-6 leading-relaxed text-primary-600">
                  {product.shortDescription ||
                    product.description.slice(0, 200)}
                  {!product.shortDescription &&
                    product.description.length > 200 &&
                    '...'}
                </p>

                {/* Product Variants */}
                {variantGroups &&
                  Object.keys(variantGroups).length > 0 && (
                    <div className="mb-6 space-y-5 border-t border-primary-100 pt-6">
                      {Object.entries(variantGroups).map(
                        ([name, values]) => (
                          <div key={name}>
                            <label className="mb-3 block text-sm font-medium text-primary-900">
                              {name}
                            </label>

                            <div className="flex flex-wrap gap-2">
                              {values.map((value) => (
                                <button
                                  key={value}
                                  type="button"
                                  onClick={() =>
                                    handleVariantSelect(name, value)
                                  }
                                  className={cn(
                                    'rounded-lg border-2 px-4 py-2 text-sm font-medium transition-all',
                                    selectedVariants[name] === value
                                      ? 'border-accent-500 bg-accent-50 text-accent-700'
                                      : 'border-primary-200 text-primary-900 hover:border-primary-300 hover:bg-primary-50'
                                  )}
                                  aria-pressed={
                                    selectedVariants[name] === value
                                  }
                                >
                                  {value}
                                </button>
                              ))}
                            </div>
                          </div>
                        )
                      )}
                    </div>
                  )}

                {/* Quantity and Stock */}
                <div className="mb-6 flex items-center gap-4 border-t border-primary-100 pt-6">
                  <QuantitySelector
                    value={quantity}
                    onChange={setQuantity}
                    max={product.stock}
                    size="md"
                  />

                  <div
                    className={cn(
                      'text-sm',
                      product.stock > 0
                        ? 'text-primary-600'
                        : 'text-red-500'
                    )}
                  >
                    {product.stock > 0
                      ? `Only ${product.stock} left in stock`
                      : 'Out of stock'}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="mb-6 flex flex-col gap-3 sm:flex-row">
                  <Button
                    size="lg"
                    fullWidth
                    onClick={handleAddToCart}
                    disabled={product.stock === 0}
                  >
                    <ShoppingBag className="mr-2 h-5 w-5" />
                    Add to Cart
                  </Button>

                  <Button
                    variant="outline"
                    size="lg"
                    fullWidth
                    onClick={handleBuyNow}
                    disabled={product.stock === 0}
                  >
                    Buy Now
                  </Button>
                </div>

                {/* Wishlist */}
                <div className="flex items-center gap-4 border-t border-primary-100 pt-4">
                  <button
                    type="button"
                    onClick={handleToggleWishlist}
                    className={cn(
                      'rounded-lg border-2 p-3 transition-colors',
                      inWishlist
                        ? 'border-accent-500 bg-accent-50 text-accent-600'
                        : 'border-primary-200 text-primary-600 hover:border-primary-300 hover:bg-primary-50'
                    )}
                    aria-pressed={inWishlist}
                    aria-label={
                      inWishlist
                        ? 'Remove from wishlist'
                        : 'Add to wishlist'
                    }
                  >
                    <Heart
                      className={cn(
                        'h-5 w-5',
                        inWishlist && 'fill-current'
                      )}
                    />
                  </button>

                  <span className="text-sm text-primary-600">
                    {inWishlist
                      ? 'Saved to wishlist'
                      : 'Save for later'}
                  </span>
                </div>

                {/* Additional Information */}
                <div className="mt-6 space-y-3 border-t border-primary-100 pt-6 text-sm text-primary-600">
                  <div className="flex gap-2">
                    <span className="w-24 font-medium text-primary-900">
                      Shipping:
                    </span>
                    <span>Free on orders over $500</span>
                  </div>

                  <div className="flex gap-2">
                    <span className="w-24 font-medium text-primary-900">
                      Returns:
                    </span>
                    <span>30-day free returns</span>
                  </div>

                  <div className="flex gap-2">
                    <span className="w-24 font-medium text-primary-900">
                      Warranty:
                    </span>
                    <span>2-year manufacturer warranty</span>
                  </div>
                </div>

              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
