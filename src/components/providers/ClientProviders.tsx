'use client'

import { useEffect } from 'react'
import { Toaster } from '@/components/common/Toast'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import { ProductQuickView } from '@/components/products/ProductQuickView'
import { initializeCart } from '@/lib/store/cart-store'
import { initializeWishlist } from '@/lib/store/wishlist-store'

export function ClientProviders({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    initializeCart()
    initializeWishlist()
  }, [])

  return (
    <>
      <Header />
      <main className="flex-1 pt-16 lg:pt-20">{children}</main>
      <Footer />
      <ProductQuickView />
      <Toaster />
    </>
  )
}