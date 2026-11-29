import type { WishlistItem } from '@/types/cart'
import { products } from '@/lib/data/products'

const WISHLIST_STORAGE_KEY = 'premium_wishlist'

const getStoredWishlist = (): WishlistItem[] => {
  if (typeof window === 'undefined') return []
  try {
    const stored = localStorage.getItem(WISHLIST_STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

const setStoredWishlist = (items: WishlistItem[]) => {
  if (typeof window === 'undefined') return
  localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(items))
}

export const wishlistApi = {
  async getWishlist(): Promise<WishlistItem[]> {
    const items = getStoredWishlist()
    return items.map(item => ({
      ...item,
      product: products.find(p => p.id === item.productId)!,
    })).filter(item => item.product)
  },

  async addItem(productId: string): Promise<WishlistItem[]> {
    const items = getStoredWishlist()
    if (!items.some(i => i.productId === productId)) {
      items.push({
        id: `wish-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        productId,
        addedAt: new Date().toISOString(),
        product: products.find(p => p.id === productId)!,
      })
      setStoredWishlist(items)
    }
    return this.getWishlist()
  },

  async removeItem(itemId: string): Promise<WishlistItem[]> {
    const items = getStoredWishlist().filter(i => i.id !== itemId)
    setStoredWishlist(items)
    return this.getWishlist()
  },

  async clearWishlist(): Promise<WishlistItem[]> {
    setStoredWishlist([])
    return []
  },

  async isInWishlist(productId: string): Promise<boolean> {
    const items = getStoredWishlist()
    return items.some(i => i.productId === productId)
  },

  async toggleWishlist(productId: string): Promise<{ added: boolean; items: WishlistItem[] }> {
    const items = getStoredWishlist()
    const index = items.findIndex(i => i.productId === productId)
    let added = false

    if (index >= 0) {
      items.splice(index, 1)
    } else {
      items.push({
        id: `wish-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        productId,
        addedAt: new Date().toISOString(),
        product: products.find(p => p.id === productId)!,
      })
      added = true
    }

    setStoredWishlist(items)
    const wishlist = await this.getWishlist()
    return { added, items: wishlist }
  },
}