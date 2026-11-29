'use client'

import { formatPrice, calculateDiscount } from '@/lib/utils/format'
import { cn } from '@/lib/utils/cn'

interface PriceDisplayProps {
  price: number
  originalPrice?: number
  size?: 'sm' | 'md' | 'lg' | 'xl'
  showDiscount?: boolean
  className?: string
}

export function PriceDisplay({ price, originalPrice, size = 'md', showDiscount = true, className }: PriceDisplayProps) {
  const hasDiscount = originalPrice && originalPrice > price
  const discount = hasDiscount ? calculateDiscount(originalPrice, price) : 0

  const sizes = {
    sm: { current: 'text-base', original: 'text-sm', discount: 'text-xs' },
    md: { current: 'text-lg', original: 'text-base', discount: 'text-sm' },
    lg: { current: 'text-xl', original: 'text-lg', discount: 'text-base' },
    xl: { current: 'text-2xl', original: 'text-xl', discount: 'text-lg' },
  }

  const currentSize = sizes[size]

  return (
    <div className={cn('flex items-baseline gap-2 flex-wrap', className)}>
      <span className={cn('font-semibold text-primary-900', currentSize.current)}>
        {formatPrice(price)}
      </span>
      {hasDiscount && (
        <>
          <span className={cn('text-primary-400 line-through', currentSize.original)}>
            {formatPrice(originalPrice!)}
          </span>
          {showDiscount && (
            <span className={cn('font-medium text-accent-600 bg-accent-50 px-2 py-0.5 rounded-full', currentSize.discount)}>
              -{discount}%
            </span>
          )}
        </>
      )}
    </div>
  )
}

export function PriceRange({ minPrice, maxPrice, size = 'md' }: { minPrice: number; maxPrice: number; size?: 'sm' | 'md' | 'lg' | 'xl' }) {
  if (minPrice === maxPrice) {
    return <PriceDisplay price={minPrice} size={size} />
  }

  const sizes = {
    sm: 'text-base',
    md: 'text-lg',
    lg: 'text-xl',
    xl: 'text-2xl',
  }

  return (
    <span className={cn('font-semibold text-primary-900', sizes[size])}>
      {formatPrice(minPrice)} - {formatPrice(maxPrice)}
    </span>
  )
}