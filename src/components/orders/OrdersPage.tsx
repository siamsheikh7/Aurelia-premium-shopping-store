'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { ChevronRight, Truck, CheckCircle, Clock, XCircle, RotateCcw, Eye, Download } from 'lucide-react'
import { cn } from '@/lib/utils/cn'
import { formatPrice } from '@/lib/utils/format'
import { Button } from '@/components/common/Button'
import { OrdersEmptyState } from '@/components/common/EmptyState'
import { Modal } from '@/components/common/Modal'
import type { Order } from '@/types/user'

const mockOrders: Order[] = [
  {
    id: 'ord-1',
    orderNumber: 'AUR-20241115-ABCD',
    status: 'delivered',
    items: [
      { id: 'oi-1', productId: 'prod-4', productName: 'Cashmere Turtleneck Sweater', productSlug: 'cashmere-turtleneck-sweater', productImage: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=100&h=100&fit=crop', quantity: 1, price: 425, selectedVariants: { Size: 'M', Color: 'Camel' }, total: 425 },
      { id: 'oi-2', productId: 'prod-23', productName: 'Cashmere Beanie', productSlug: 'cashmere-beanie', productImage: 'https://images.unsplash.com/photo-1576871337632-b9aef4c17ab9?w=100&h=100&fit=crop', quantity: 1, price: 125, selectedVariants: { Color: 'Charcoal' }, total: 125 },
    ],
    subtotal: 550,
    discount: 55,
    shipping: 0,
    tax: 44,
    total: 539,
    currency: 'USD',
    shippingAddress: { id: 'addr-1', type: 'shipping', firstName: 'John', lastName: 'Doe', address1: '123 Main St', city: 'New York', state: 'NY', postalCode: '10001', country: 'United States', isDefault: true },
    billingAddress: { id: 'addr-2', type: 'billing', firstName: 'John', lastName: 'Doe', address1: '123 Main St', city: 'New York', state: 'NY', postalCode: '10001', country: 'United States', isDefault: true },
    paymentMethod: { id: 'pm-1', type: 'credit_card', brand: 'Visa', last4: '4242', isDefault: true },
    trackingNumber: '1Z999AA10123456784',
    estimatedDelivery: '2024-11-20',
    createdAt: '2024-11-15T10:30:00Z',
    updatedAt: '2024-11-20T14:00:00Z',
  },
  {
    id: 'ord-2',
    orderNumber: 'AUR-20241110-EFGH',
    status: 'shipped',
    items: [
      { id: 'oi-3', productId: 'prod-7', productName: 'Italian Leather Chelsea Boots', productSlug: 'italian-leather-chelsea-boots', productImage: 'https://images.unsplash.com/photo-1603491018308-3ea7f3152a5b?w=100&h=100&fit=crop', quantity: 1, price: 545, selectedVariants: { Size: '42', Color: 'Black' }, total: 545 },
    ],
    subtotal: 545,
    discount: 0,
    shipping: 0,
    tax: 43.6,
    total: 588.6,
    currency: 'USD',
    shippingAddress: { id: 'addr-1', type: 'shipping', firstName: 'John', lastName: 'Doe', address1: '123 Main St', city: 'New York', state: 'NY', postalCode: '10001', country: 'United States', isDefault: true },
    billingAddress: { id: 'addr-2', type: 'billing', firstName: 'John', lastName: 'Doe', address1: '123 Main St', city: 'New York', state: 'NY', postalCode: '10001', country: 'United States', isDefault: true },
    paymentMethod: { id: 'pm-1', type: 'credit_card', brand: 'Visa', last4: '4242', isDefault: true },
    trackingNumber: '1Z999AA10123456785',
    estimatedDelivery: '2024-11-28',
    createdAt: '2024-11-10T14:20:00Z',
    updatedAt: '2024-11-25T09:00:00Z',
  },
  {
    id: 'ord-3',
    orderNumber: 'AUR-20241105-IJKL',
    status: 'processing',
    items: [
      { id: 'oi-4', productId: 'prod-5', productName: 'Structured Leather Tote Bag', productSlug: 'structured-leather-tote-bag', productImage: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=100&h=100&fit=crop', quantity: 1, price: 895, selectedVariants: { Color: 'Cognac' }, total: 895 },
    ],
    subtotal: 895,
    discount: 134.25,
    shipping: 0,
    tax: 60.85,
    total: 821.6,
    currency: 'USD',
    shippingAddress: { id: 'addr-1', type: 'shipping', firstName: 'John', lastName: 'Doe', address1: '123 Main St', city: 'New York', state: 'NY', postalCode: '10001', country: 'United States', isDefault: true },
    billingAddress: { id: 'addr-2', type: 'billing', firstName: 'John', lastName: 'Doe', address1: '123 Main St', city: 'New York', state: 'NY', postalCode: '10001', country: 'United States', isDefault: true },
    paymentMethod: { id: 'pm-1', type: 'credit_card', brand: 'Visa', last4: '4242', isDefault: true },
    createdAt: '2024-11-05T09:15:00Z',
    updatedAt: '2024-11-05T09:15:00Z',
  },
]

const statusConfig = {
  pending: { label: 'Pending', icon: Clock, color: 'bg-amber-100 text-amber-700' },
  confirmed: { label: 'Confirmed', icon: CheckCircle, color: 'bg-blue-100 text-blue-700' },
  processing: { label: 'Processing', icon: Clock, color: 'bg-blue-100 text-blue-700' },
  shipped: { label: 'Shipped', icon: Truck, color: 'bg-purple-100 text-purple-700' },
  delivered: { label: 'Delivered', icon: CheckCircle, color: 'bg-green-100 text-green-700' },
  cancelled: { label: 'Cancelled', icon: XCircle, color: 'bg-red-100 text-red-700' },
  refunded: { label: 'Refunded', icon: RotateCcw, color: 'bg-gray-100 text-gray-700' },
  returned: { label: 'Returned', icon: RotateCcw, color: 'bg-gray-100 text-gray-700' },
}

export function OrdersPage() {
  const [orders] = useState<Order[]>(mockOrders)
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null)
  const [showOrderDetail, setShowOrderDetail] = useState(false)

  return (
    <>
      <div className="py-8 lg:py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
            className="mb-8"
          >
            <h1 className="font-display font-medium tracking-tight text-primary-900 text-display-sm lg:text-display-md mb-2">
              My Orders
            </h1>
            <p className="text-primary-600">
              Track and manage your orders
            </p>
          </motion.div>

          {orders.length === 0 ? (
            <OrdersEmptyState onStartShopping={() => { window.location.href = '/products' }} />
          ) : (
            <div className="space-y-6">
              {orders.map((order, index) => (
                <motion.article
                  key={order.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05, ease: [0.4, 0, 0.2, 1] }}
                className="bg-white rounded-2xl border border-primary-100 overflow-hidden hover:shadow-lg transition-shadow"
              >
                <div className="p-6 lg:p-8">
                  <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
                    <div className="flex items-center gap-4">
                      <div className="relative w-20 h-24 rounded-lg overflow-hidden bg-primary-100 flex-shrink-0">
                        <Image
                          src={order.items[0]?.productImage}
                          alt={order.items[0]?.productName}
                          fill
                          className="object-cover"
                          sizes="80px"
                        />
                      </div>
                      <div>
                        <p className="text-sm text-primary-500">Order Number</p>
                        <p className="font-mono font-medium text-primary-900">{order.orderNumber}</p>
                      </div>
                      {order.items.length > 1 && (
                        <span className="px-3 py-1 text-sm font-medium bg-primary-100 text-primary-700 rounded-full">
                          +{order.items.length - 1} more
                        </span>
                      )}
                    </div>

                    <div className="flex flex-col lg:items-end gap-2">
                      <div className="flex items-center gap-2">
                        {(() => {
                          const config = statusConfig[order.status]
                          const StatusIcon = config.icon
                          return (
                            <>
                              <StatusIcon className="w-4 h-4" />
                              <span className={cn('px-3 py-1 rounded-full text-sm font-medium', config.color)}>
                                {config.label}
                              </span>
                            </>
                          )
                        })()}
                      </div>
                      <p className="text-sm text-primary-500">
                        {new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}
                      </p>
                      <p className="font-semibold text-primary-900 text-lg">
                        {formatPrice(order.total)}
                      </p>
                    </div>
                  </div>

                  <div className="border-t border-primary-100 pt-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
                    <div className="flex flex-wrap gap-2">
                      {order.items.slice(0, 3).map(item => (
                        <Link
                          key={item.id}
                          href={`/products/${item.productSlug}`}
                          className="text-sm text-primary-600 hover:text-accent-600 transition-colors"
                        >
                          {item.productName} × {item.quantity}
                        </Link>
                      ))}
                    </div>

                    <div className="flex items-center gap-3">
                      {order.trackingNumber && (
                        <Button variant="outline" size="sm" onClick={() => window.open(`https://tools.usps.com/go/TrackConfirmAction?tLabels=${order.trackingNumber}`, '_blank')}>
                          <Truck className="w-4 h-4 mr-2" />
                          Track
                        </Button>
                      )}
                      <Button variant="outline" size="sm" onClick={() => { setSelectedOrder(order); setShowOrderDetail(true) }}>
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </Button>
                      <Button variant="ghost" size="sm">
                        <RotateCcw className="w-4 h-4 mr-2" />
                        Reorder
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Download className="w-4 h-4 mr-2" />
                        Invoice
                      </Button>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-12 text-center"
        >
          <Link
            href="/products"
            className="inline-flex items-center gap-2 px-8 py-3 rounded-lg border-2 border-primary-900 text-primary-900 font-medium hover:bg-primary-50 transition-colors"
          >
            <ChevronRight className="w-5 h-5 rotate-180" />
            Continue Shopping
          </Link>
        </motion.div>
      </div>
    </div>

    <Modal
      isOpen={showOrderDetail}
      onClose={() => setShowOrderDetail(false)}
      title="Order Details"
      size="xl"
    >
      {selectedOrder && <OrderDetailModal order={selectedOrder} onClose={() => setShowOrderDetail(false)} />}
    </Modal>
  </>
)
}

function OrderDetailModal({ order, onClose }: { order: Order; onClose: () => void }) {
  const config = statusConfig[order.status]
  const StatusIcon = config.icon

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-primary-50 rounded-xl p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-primary-900">Order Summary</h3>
              <span className={cn('px-3 py-1 rounded-full text-sm font-medium', config.color)}>
                <StatusIcon className="inline-block w-4 h-4 mr-1" /> {config.label}
              </span>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-primary-500">Order Number</p>
                <p className="font-mono font-medium text-primary-900">{order.orderNumber}</p>
              </div>
              <div>
                <p className="text-primary-500">Date</p>
                <p className="font-medium text-primary-900">{new Date(order.createdAt).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</p>
              </div>
              <div>
                <p className="text-primary-500">Payment</p>
                <p className="font-medium text-primary-900">{order.paymentMethod.brand} ending in {order.paymentMethod.last4}</p>
              </div>
              <div>
                <p className="text-primary-500">Shipping</p>
                <p className="font-medium text-primary-900">{order.shipping === 0 ? 'Free' : formatPrice(order.shipping)}</p>
              </div>
            </div>
            {order.trackingNumber && (
              <div className="mt-4 p-4 bg-white rounded-lg border border-primary-200">
                <p className="text-primary-500 text-sm mb-1">Tracking Number</p>
                <p className="font-mono text-primary-900">{order.trackingNumber}</p>
                <a href={`https://tools.usps.com/go/TrackConfirmAction?tLabels=${order.trackingNumber}`} target="_blank" rel="noopener noreferrer" className="text-sm text-accent-600 hover:text-accent-700 underline-offset-2 mt-2 inline-block">
                  Track Shipment →
                </a>
              </div>
            )}
          </div>

          <div className="bg-primary-50 rounded-xl p-6">
            <h3 className="font-semibold text-primary-900 mb-4">Items</h3>
            <div className="space-y-4">
              {order.items.map(item => (
                <div key={item.id} className="flex gap-4 p-4 bg-white rounded-lg border border-primary-100">
                  <div className="w-16 h-20 rounded-lg overflow-hidden bg-primary-100 flex-shrink-0">
                    <Image src={item.productImage} alt={item.productName} fill className="object-cover" sizes="64px" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <Link href={`/products/${item.productSlug}`} className="font-medium text-primary-900 hover:text-accent-600 block truncate">
                      {item.productName}
                    </Link>
                    <p className="text-sm text-primary-500">{Object.entries(item.selectedVariants).map(([k, v]) => `${k}: ${v}`).join(', ')}</p>
                    <p className="text-sm text-primary-500">Qty: {item.quantity}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-primary-900">{formatPrice(item.total)}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-1 space-y-6">
          <div className="bg-primary-50 rounded-xl p-6">
            <h3 className="font-semibold text-primary-900 mb-4">Price Details</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between"><span className="text-primary-600">Subtotal</span><span className="font-medium text-primary-900">{formatPrice(order.subtotal)}</span></div>
              {order.discount > 0 && <div className="flex justify-between text-accent-600"><span>Discount</span><span className="font-medium">-{formatPrice(order.discount)}</span></div>}
              <div className="flex justify-between"><span className="text-primary-600">Shipping</span><span className="font-medium text-primary-900">{order.shipping === 0 ? 'Free' : formatPrice(order.shipping)}</span></div>
              <div className="flex justify-between"><span className="text-primary-600">Tax</span><span className="font-medium text-primary-900">{formatPrice(order.tax)}</span></div>
              <div className="border-t border-primary-200 pt-3 flex justify-between text-lg font-semibold"><span className="text-primary-900">Total</span><span className="text-primary-900">{formatPrice(order.total)}</span></div>
            </div>
          </div>

          <div className="bg-primary-50 rounded-xl p-6">
            <h3 className="font-semibold text-primary-900 mb-4">Shipping Address</h3>
            <address className="text-primary-600 not-italic text-sm leading-relaxed">
              {order.shippingAddress.firstName} {order.shippingAddress.lastName}<br />
              {order.shippingAddress.address1}<br />
              {order.shippingAddress.address2 && <>{order.shippingAddress.address2}<br /></>}<br />
              {order.shippingAddress.city}, {order.shippingAddress.state} {order.shippingAddress.postalCode}<br />
              {order.shippingAddress.country}
            </address>
          </div>

          <div className="bg-primary-50 rounded-xl p-6">
            <h3 className="font-semibold text-primary-900 mb-4">Billing Address</h3>
            <address className="text-primary-600 not-italic text-sm leading-relaxed">
              {order.billingAddress.firstName} {order.billingAddress.lastName}<br />
              {order.billingAddress.address1}<br />
              {order.billingAddress.city}, {order.billingAddress.state} {order.billingAddress.postalCode}<br />
              {order.billingAddress.country}
            </address>
          </div>
        </div>
      </div>

      <div className="flex justify-end gap-3 pt-4 border-t border-primary-100">
        <Button variant="outline" onClick={onClose}>Close</Button>
        <Button onClick={() => { window.location.href = `/orders/${order.id}/return`; onClose() }}>Start Return</Button>
      </div>
    </div>
  )
}
