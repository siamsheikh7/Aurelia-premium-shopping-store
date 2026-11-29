'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { Trash2, ShoppingBag, Heart, RotateCcw } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import { Button } from '@/components/common/Button'
import { ProductCard } from '@/components/products/ProductCard'
import { WishlistEmptyState } from '@/components/common/EmptyState'
import { useWishlistStore } from '@/lib/store/wishlist-store'
import { useCartStore } from '@/lib/store/cart-store'
import { showToast } from '@/components/common/Toast'
import type { WishlistItem } from '@/types/cart'

export function WishlistPage() {
  const { items, removeItem, itemCount, clearWishlist } = useWishlistStore()
  const { addItem } = useCartStore()
  const [removingId, setRemovingId] = useState<string | null>(null)

  const handleRemoveItem = async (itemId: string) => {
    setRemovingId(itemId)
    await removeItem(itemId)
    setRemovingId(null)
    showToast('Removed from wishlist', { type: 'info' })
  }

  const handleAddToCart = async (item: WishlistItem) => {
    await addItem(item.product, 1, {})
    showToast(`${item.product.name} added to cart`, { type: 'success' })
  }

  const handleMoveAllToCart = async () => {
    for (const item of items) {
      await addItem(item.product, 1, {})
    }
    showToast('All items moved to cart', { type: 'success' })
  }

  if (items.length === 0) {
    return (
      <div className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <WishlistEmptyState onStartShopping={() => { window.location.href = '/products' }} />
        </div>
      </div>
    )
  }

  return (
    <div className="py-8 lg:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8"
        >
          <div>
            <h1 className="font-display font-medium tracking-tight text-primary-900 text-display-sm lg:text-display-md mb-2">
              My Wishlist
            </h1>
            <p className="text-primary-600">
              {itemCount} {itemCount === 1 ? 'item' : 'items'} saved for later
            </p>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={handleMoveAllToCart} disabled={items.length === 0}>
              <ShoppingBag className="w-4 h-4 mr-2" />
              Move All to Cart
            </Button>
            <Button variant="ghost" onClick={clearWishlist} disabled={items.length === 0}>
              <Trash2 className="w-4 h-4 mr-2" />
              Clear Wishlist
            </Button>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 lg:gap-8"
        >
          {items.map((item, index) => (
            <motion.article
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
              className={cn('relative group', removingId === item.id && 'opacity-0')}
            >
              <div className="absolute top-3 right-3 z-10">
                <button
                  onClick={() => handleRemoveItem(item.id)}
                  disabled={!!removingId}
                  className="p-2 rounded-full bg-white/90 backdrop-blur-sm text-primary-400 hover:text-primary-600 hover:bg-white shadow-lg transition-colors disabled:opacity-50"
                  aria-label="Remove from wishlist"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>

              <ProductCard product={item.product} variant="featured" showQuickView={true} />

              <div className="mt-4 pt-4 border-t border-primary-100 flex gap-3">
                <Button variant="primary" fullWidth size="sm" onClick={() => handleAddToCart(item)}>
                  <ShoppingBag className="w-4 h-4 mr-2" />
                  Add to Cart
                </Button>
                <Button variant="ghost" fullWidth size="sm" onClick={() => handleRemoveItem(item.id)}>
                  <Heart className="w-4 h-4 fill-accent-500 text-accent-500" />
                </Button>
              </div>
            </motion.article>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 text-center"
        >
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-lg border-2 border-primary-900 text-primary-900 font-medium hover:bg-primary-50 transition-colors"
          >
            <RotateCcw className="w-5 h-5" />
            Continue Shopping
          </Link>
        </motion.div>
      </div>
    </div>
  )
}
