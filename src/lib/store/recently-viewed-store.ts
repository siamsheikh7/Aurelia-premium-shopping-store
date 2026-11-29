import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { RecentlyViewedState, RecentlyViewedActions } from '@/types/cart'

const MAX_RECENTLY_VIEWED = 20

type RecentlyViewedStore = RecentlyViewedState & RecentlyViewedActions

export const useRecentlyViewedStore = create<RecentlyViewedStore>()(
  persist(
    (set, get) => ({
      items: [],
      maxItems: MAX_RECENTLY_VIEWED,

      addItem: (productId) => {
        const items = get().items.filter(i => i.productId !== productId)
        items.unshift({ productId, viewedAt: new Date().toISOString() })
        if (items.length > MAX_RECENTLY_VIEWED) {
          items.pop()
        }
        set({ items })
      },

      getItems: () => get().items.map(i => i.productId),

      clearHistory: () => set({ items: [] }),
    }),
    {
      name: 'recently-viewed-storage',
    }
  )
)