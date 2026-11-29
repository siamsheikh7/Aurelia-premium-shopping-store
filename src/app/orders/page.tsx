import { Metadata } from 'next'
import { OrdersPage } from '@/components/orders/OrdersPage'

export const metadata: Metadata = {
  title: 'My Orders',
  description: 'View your order history and track shipments.',
}

export default function OrdersPageWrapper() {
  return <OrdersPage />
}