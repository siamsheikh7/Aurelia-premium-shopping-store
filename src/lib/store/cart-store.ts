import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CartState, CartActions } from '@/types/cart'
import { cartApi } from '@/lib/api/cart-api'

type CartStore = CartState & CartActions

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      itemCount: 0,
      subtotal: 0,
      discount: 0,
      shipping: 0,
      total: 0,
      couponCode: undefined,
      couponDiscount: undefined,

      addItem: async (product, quantity, variants) => {
        await cartApi.addItem(product.id, quantity, variants)
        const cart = await cartApi.getCart()
        set(cart)
      },

      removeItem: async (itemId) => {
        await cartApi.removeItem(itemId)
        const cart = await cartApi.getCart()
        set(cart)
      },

      updateQuantity: async (itemId, quantity) => {
        await cartApi.updateQuantity(itemId, quantity)
        const cart = await cartApi.getCart()
        set(cart)
      },

      updateVariants: async (itemId, variants) => {
        await cartApi.updateVariants(itemId, variants)
        const cart = await cartApi.getCart()
        set(cart)
      },

      clearCart: async () => {
        await cartApi.clearCart()
        set({
          items: [],
          itemCount: 0,
          subtotal: 0,
          discount: 0,
          shipping: 0,
          total: 0,
          couponCode: undefined,
          couponDiscount: undefined,
        })
      },

      applyCoupon: async (code) => {
        const result = await cartApi.applyCoupon(code)
        if (result.valid) {
          const cart = await cartApi.getCart()
          const discount = (cart.subtotal * result.discount) / 100
          const total = cart.subtotal - discount + cart.shipping
          set({ ...cart, couponCode: code, couponDiscount: discount, discount, total })
        }
        return result
      },

      removeCoupon: async () => {
        const cart = await cartApi.getCart()
        const total = cart.subtotal + cart.shipping
        set({ ...cart, couponCode: undefined, couponDiscount: undefined, discount: 0, total })
      },

      getItemCount: () => get().itemCount,
      getSubtotal: () => get().subtotal,
      getTotal: () => get().total,
    }),
    {
      name: 'cart-storage',
      partialize: state => ({
        couponCode: state.couponCode,
        couponDiscount: state.couponDiscount,
      }),
    }
  )
)

export const initializeCart = async () => {
  const cart = await cartApi.getCart()
  useCartStore.setState(cart)
}