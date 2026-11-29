import type { Product } from './product'

export interface CartItem {
  id: string
  productId: string
  product: Product
  quantity: number
  selectedVariants: Record<string, string>
  addedAt: string
}

export interface CartState {
  items: CartItem[]
  itemCount: number
  subtotal: number
  discount: number
  shipping: number
  total: number
  couponCode?: string
  couponDiscount?: number
}

export interface CartActions {
  addItem: (product: Product, quantity: number, variants?: Record<string, string>) => Promise<void>
  removeItem: (itemId: string) => Promise<void>
  updateQuantity: (itemId: string, quantity: number) => Promise<void>
  updateVariants: (itemId: string, variants: Record<string, string>) => Promise<void>
  clearCart: () => Promise<void>
  applyCoupon: (code: string) => Promise<{ valid: boolean; discount: number }>
  removeCoupon: () => Promise<void>
  getItemCount: () => number
  getSubtotal: () => number
  getTotal: () => number
}

export interface WishlistItem {
  id: string
  productId: string
  product: Product
  addedAt: string
}

export interface WishlistState {
  items: WishlistItem[]
  itemCount: number
}

export interface WishlistActions {
  addItem: (product: Product) => Promise<void>
  removeItem: (itemId: string) => Promise<void>
  clearWishlist: () => Promise<void>
  isInWishlist: (productId: string) => boolean
  toggleWishlist: (product: Product) => Promise<boolean>
}

export interface RecentlyViewedItem {
  productId: string
  viewedAt: string
}

export interface RecentlyViewedState {
  items: RecentlyViewedItem[]
  maxItems: number
}

export interface RecentlyViewedActions {
  addItem: (productId: string) => void
  getItems: () => string[]
  clearHistory: () => void
}