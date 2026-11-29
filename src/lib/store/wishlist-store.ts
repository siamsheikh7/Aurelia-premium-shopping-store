import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { WishlistState, WishlistActions } from '@/types/cart'
import { wishlistApi } from '@/lib/api/wishlist-api'

type WishlistStore = WishlistState & WishlistActions

export const useWishlistStore = create<WishlistStore>()(
  persist(
    (set, get) => ({
      items: [],
      itemCount: 0,

      addItem: async (product) => {
        await wishlistApi.addItem(product.id)
        const items = await wishlistApi.getWishlist()
        set({ items, itemCount: items.length })
      },

      removeItem: async (itemId) => {
        await wishlistApi.removeItem(itemId)
        const items = await wishlistApi.getWishlist()
        set({ items, itemCount: items.length })
      },

      clearWishlist: async () => {
        await wishlistApi.clearWishlist()
        set({ items: [], itemCount: 0 })
      },

      isInWishlist: (productId) => {
        return get().items.some(item => item.productId === productId)
      },

      toggleWishlist: async (product) => {
        const result = await wishlistApi.toggleWishlist(product.id)
        set({ items: result.items, itemCount: result.items.length })
        return result.added
      },
    }),
    {
      name: 'wishlist-storage',
      partialize: () => ({}),
    }
  )
)

export const initializeWishlist = async () => {
  const items = await wishlistApi.getWishlist()
  useWishlistStore.setState({ items, itemCount: items.length })
}