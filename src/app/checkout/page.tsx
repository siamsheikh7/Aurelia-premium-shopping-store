import { Metadata } from 'next'
import { CheckoutPage } from '@/components/checkout/CheckoutPage'

export const metadata: Metadata = {
  title: 'Checkout',
  description: 'Complete your purchase securely.',
}

export default function CheckoutPageWrapper() {
  return <CheckoutPage />
}