'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { Trash2, Heart, RotateCcw, Shield, Truck } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import { formatPrice } from '@/lib/utils/format'
import { PriceDisplay } from '@/components/common/PriceDisplay'
import { Button } from '@/components/common/Button'
import { QuantitySelector } from '@/components/common/QuantitySelector'
import { CartEmptyState } from '@/components/common/EmptyState'
import { useCartStore } from '@/lib/store/cart-store'
import { useWishlistStore } from '@/lib/store/wishlist-store'
import { showToast } from '@/components/common/Toast'
import type { CartItem } from '@/types/cart'

export function CartPage() {
  const { items, subtotal, shipping, total, discount, couponCode, couponDiscount, updateQuantity, removeItem, clearCart, applyCoupon, removeCoupon, getItemCount } = useCartStore()
  const { addItem: addToWishlist } = useWishlistStore()
  const [couponInput, setCouponInput] = useState('')
  const [applyingCoupon, setApplyingCoupon] = useState(false)
  const [savingForLater, setSavingForLater] = useState<Set<string>>(new Set())

  const itemCount = getItemCount()

  const handleUpdateQuantity = async (itemId: string, quantity: number) => {
    await updateQuantity(itemId, quantity)
  }

  const handleRemoveItem = async (itemId: string) => {
    await removeItem(itemId)
    showToast('Item removed from cart', { type: 'info' })
  }

  const handleSaveForLater = async (item: CartItem) => {
    const newSaving = new Set(savingForLater)
    newSaving.add(item.id)
    setSavingForLater(newSaving)
    await removeItem(item.id)
    await addToWishlist(item.product)
    showToast('Saved for later', { type: 'success' })
  }

  const handleApplyCoupon = async () => {
    if (!couponInput.trim()) return
    setApplyingCoupon(true)
    const result = await applyCoupon(couponInput)
    if (result.valid) {
      showToast(`Coupon applied! ${result.discount}% off`, { type: 'success' })
      setCouponInput('')
    } else {
      showToast('Invalid coupon code', { type: 'error' })
    }
    setApplyingCoupon(false)
  }

  const handleRemoveCoupon = async () => {
    await removeCoupon()
    showToast('Coupon removed', { type: 'info' })
  }

  const handleContinueShopping = () => {
    window.location.href = '/products'
  }

  const handleProceedToCheckout = () => {
    if (items.length === 0) return
    window.location.href = '/checkout'
  }

  if (items.length === 0) {
    return (
      <div className="py-16 lg:py-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <CartEmptyState onContinueShopping={handleContinueShopping} />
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
          className="mb-8"
        >
          <h1 className="font-display font-medium tracking-tight text-primary-900 text-display-sm lg:text-display-md mb-2">
            Shopping Cart
          </h1>
          <p className="text-primary-600">
            {itemCount} {itemCount === 1 ? 'item' : 'items'} in your cart
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl border border-primary-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full" role="table">
                  <thead>
                    <tr className="border-b border-primary-100 bg-primary-50">
                      <th className="px-6 py-4 text-left text-xs font-semibold text-primary-500 uppercase tracking-wide">Product</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-primary-500 uppercase tracking-wide hidden md:table-cell">Variant</th>
                      <th className="px-6 py-4 text-right text-xs font-semibold text-primary-500 uppercase tracking-wide">Price</th>
                      <th className="px-6 py-4 text-center text-xs font-semibold text-primary-500 uppercase tracking-wide">Quantity</th>
                      <th className="px-6 py-4 text-right text-xs font-semibold text-primary-500 uppercase tracking-wide">Total</th>
                      <th className="px-6 py-4 text-right text-xs font-semibold text-primary-500 uppercase tracking-wide">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-primary-100">
                    {items.map((item, index) => (
                      <motion.tr
                        key={item.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.3, delay: index * 0.05 }}
                        className={cn('hover:bg-primary-50/50', savingForLater.has(item.id) && 'opacity-50')}
                      >
                        <td className="px-6 py-6">
                          <div className="flex items-center gap-4">
                            <div className="relative w-20 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-primary-100">
                              <Image
                                src={item.product.images[0]?.url}
                                alt={item.product.name}
                                fill
                                className="object-cover"
                                sizes="80px"
                              />
                            </div>
                            <div className="min-w-0">
                              <Link href={`/products/${item.product.slug}`} className="font-medium text-primary-900 hover:text-accent-600 transition-colors block truncate">
                                {item.product.name}
                              </Link>
                              <p className="text-sm text-primary-500 truncate">{item.product.brand}</p>
                              {Object.keys(item.selectedVariants).length > 0 && (
                                <div className="mt-1 flex flex-wrap gap-1">
                                  {Object.entries(item.selectedVariants).map(([name, value]) => (
                                    <span key={name} className="text-xs text-primary-500 bg-primary-100 px-2 py-0.5 rounded">
                                      {name}: {value}
                                    </span>
                                  ))}
                                </div>
                              )}
                            </div>
                          </div>
                        </td>

                        <td className="px-6 py-6 hidden md:table-cell">
                          <div className="space-y-1">
                            {Object.entries(item.selectedVariants).map(([name, value]) => (
                              <div key={name} className="text-sm text-primary-600">
                                <span className="font-medium text-primary-900">{name}:</span> {value}
                              </div>
                            ))}
                            {Object.keys(item.selectedVariants).length === 0 && (
                              <span className="text-sm text-primary-400">—</span>
                            )}
                          </div>
                        </td>

                        <td className="px-6 py-6 text-right">
                          <PriceDisplay price={item.product.price} originalPrice={item.product.originalPrice} size="md" />
                        </td>

                        <td className="px-6 py-6 text-center">
                          <QuantitySelector
                            value={item.quantity}
                            onChange={quantity => handleUpdateQuantity(item.id, quantity)}
                            max={item.product.stock}
                            size="md"
                          />
                        </td>

                        <td className="px-6 py-6 text-right">
                          <span className="font-semibold text-primary-900 text-lg">
                            {formatPrice(item.product.price * item.quantity)}
                          </span>
                        </td>

                        <td className="px-6 py-6 text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => handleSaveForLater(item)}
                              className="p-2 rounded-lg text-primary-400 hover:text-accent-600 hover:bg-accent-50 transition-colors"
                              aria-label="Save for later"
                            >
                              <Heart className="w-5 h-5" />
                            </button>
                            <button
                              onClick={() => handleRemoveItem(item.id)}
                              className="p-2 rounded-lg text-primary-400 hover:text-primary-600 hover:bg-primary-100 transition-colors"
                              aria-label="Remove item"
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </div>
                        </td>
                      </motion.tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="px-6 py-4 border-t border-primary-100 flex items-center justify-between">
                <Button variant="ghost" onClick={clearCart} disabled={items.length === 0}>
                  <Trash2 className="w-4 h-4 mr-2" />
                  Clear Cart
                </Button>
                <Link
                  href="/products"
                  className="text-primary-900 font-medium hover:text-accent-600 transition-colors inline-flex items-center gap-1"
                >
                  <RotateCcw className="w-4 h-4" />
                  Continue Shopping
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-24 space-y-6">
              <div className="bg-white rounded-2xl border border-primary-100 p-6">
                <h2 className="font-semibold text-primary-900 mb-4">Order Summary</h2>

                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-primary-600">Subtotal ({itemCount} items)</span>
                    <span className="font-medium text-primary-900">{formatPrice(subtotal)}</span>
                  </div>

                  {discount > 0 && (
                    <div className="flex justify-between text-sm text-accent-600">
                      <span>Discount{couponCode ? ` (${couponCode})` : ''}</span>
                      <span className="font-medium">-{formatPrice(discount)}</span>
                    </div>
                  )}

                  <div className="flex justify-between text-sm">
                    <span className="text-primary-600">Estimated Shipping</span>
                    <span className="font-medium text-primary-900">
                      {shipping === 0 ? 'Free' : formatPrice(shipping)}
                    </span>
                  </div>

                  {subtotal < 500 && shipping > 0 && (
                    <p className="text-xs text-primary-500">
                      Add {formatPrice(500 - subtotal)} more for free shipping
                    </p>
                  )}

                  <div className="border-t border-primary-100 pt-3 flex justify-between text-lg font-semibold">
                    <span className="text-primary-900">Total</span>
                    <span className="text-primary-900">{formatPrice(total)}</span>
                  </div>
                </div>

                {couponCode ? (
                  <div className="flex items-center gap-2 p-3 bg-accent-50 rounded-lg border border-accent-200 mb-4">
                    <span className="text-sm font-medium text-accent-700">Coupon: {couponCode} ({couponDiscount}% off)</span>
                    <button onClick={handleRemoveCoupon} className="ml-auto text-sm text-accent-600 hover:text-accent-700">
                      Remove
                    </button>
                  </div>
                ) : (
                  <div className="flex gap-2 mb-4">
                    <input
                      type="text"
                      value={couponInput}
                      onChange={e => setCouponInput(e.target.value)}
                      placeholder="Coupon code"
                      className="flex-1 px-4 py-3 rounded-lg border border-primary-200 bg-white text-primary-900 placeholder:text-primary-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                      onKeyDown={e => e.key === 'Enter' && handleApplyCoupon()}
                    />
                    <Button size="sm" onClick={handleApplyCoupon} loading={applyingCoupon}>
                      Apply
                    </Button>
                  </div>
                )}

                <Button size="xl" fullWidth onClick={handleProceedToCheckout} className="mb-4">
                  Proceed to Checkout
                  <svg className="w-5 h-5 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Button>

                <Link
                  href="/products"
                  className="block text-center text-primary-900 font-medium hover:text-accent-600 transition-colors"
                >
                  Continue Shopping
                </Link>
              </div>

              <div className="bg-white rounded-2xl border border-primary-100 p-6">
                <h3 className="font-semibold text-primary-900 mb-4">Benefits</h3>
                <ul className="space-y-4">
                  <li className="flex items-center gap-3">
                    <Truck className="w-5 h-5 text-primary-400 flex-shrink-0" />
                    <span className="text-sm text-primary-600">Free shipping over $500</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <RotateCcw className="w-5 h-5 text-primary-400 flex-shrink-0" />
                    <span className="text-sm text-primary-600">30-day free returns</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <Shield className="w-5 h-5 text-primary-400 flex-shrink-0" />
                    <span className="text-sm text-primary-600">2-year warranty</span>
                  </li>
                  <li className="flex items-center gap-3">
                    <span className="w-5 h-5 text-primary-400 flex-shrink-0">
                      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
                    </span>
                    <span className="text-sm text-primary-600">Secure checkout</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}