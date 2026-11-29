import type { CartItem, CartState } from '@/types/cart'
import { products } from '@/lib/data/products'

const CART_STORAGE_KEY = 'premium_cart'

const getStoredCart = (): CartItem[] => {
  if (typeof window === 'undefined') return []
  try {
    const stored = localStorage.getItem(CART_STORAGE_KEY)
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

const setStoredCart = (items: CartItem[]) => {
  if (typeof window === 'undefined') return
  localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
}

export const cartApi = {
  async getCart(): Promise<CartState> {
    const items = getStoredCart()
    const enrichedItems = items.map(item => {
      const product = products.find(p => p.id === item.productId)
      return { ...item, product: product! }
    }).filter(item => item.product)

    const subtotal = enrichedItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
    const itemCount = enrichedItems.reduce((sum, item) => sum + item.quantity, 0)
    const shipping = subtotal > 500 ? 0 : 25
    const total = subtotal + shipping

    return {
      items: enrichedItems,
      itemCount,
      subtotal,
      discount: 0,
      shipping,
      total,
    }
  },

  async addItem(productId: string, quantity = 1, variants: Record<string, string> = {}): Promise<CartState> {
    const items = getStoredCart()
    const existingIndex = items.findIndex(
      i => i.productId === productId && JSON.stringify(i.selectedVariants) === JSON.stringify(variants)
    )

    if (existingIndex >= 0) {
      items[existingIndex].quantity += quantity
    } else {
      items.push({
        id: `cart-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        productId,
        quantity,
        selectedVariants: variants,
        addedAt: new Date().toISOString(),
        product: products.find(p => p.id === productId)!,
      })
    }

    setStoredCart(items)
    return this.getCart()
  },

  async removeItem(itemId: string): Promise<CartState> {
    const items = getStoredCart().filter(i => i.id !== itemId)
    setStoredCart(items)
    return this.getCart()
  },

  async updateQuantity(itemId: string, quantity: number): Promise<CartState> {
    const items = getStoredCart()
    const index = items.findIndex(i => i.id === itemId)
    if (index >= 0) {
      if (quantity <= 0) {
        items.splice(index, 1)
      } else {
        items[index].quantity = quantity
      }
      setStoredCart(items)
    }
    return this.getCart()
  },

  async updateVariants(itemId: string, variants: Record<string, string>): Promise<CartState> {
    const items = getStoredCart()
    const index = items.findIndex(i => i.id === itemId)
    if (index >= 0) {
      items[index].selectedVariants = variants
      setStoredCart(items)
    }
    return this.getCart()
  },

  async clearCart(): Promise<CartState> {
    setStoredCart([])
    return this.getCart()
  },

  async applyCoupon(code: string): Promise<{ valid: boolean; discount: number }> {
    const validCoupons: Record<string, number> = {
      'WELCOME10': 10,
      'PREMIUM15': 15,
      'VIP20': 20,
    }
    const discount = validCoupons[code.toUpperCase()]
    return { valid: !!discount, discount: discount || 0 }
  },
}