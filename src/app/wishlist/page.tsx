import { Metadata } from 'next'
import { WishlistPage } from '@/components/wishlist/WishlistPage'

export const metadata: Metadata = {
  title: 'Wishlist',
  description: 'Your saved items for later.',
}

export default function WishlistPageWrapper() {
  return <WishlistPage />
}