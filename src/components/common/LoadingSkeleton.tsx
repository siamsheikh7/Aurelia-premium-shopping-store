'use client'

import { cn } from '@/lib/utils/cn'

interface SkeletonProps {
  className?: string
  variant?: 'text' | 'circular' | 'rectangular' | 'card' | 'product'
  width?: string | number
  height?: string | number
}

export function Skeleton({ className, variant = 'rectangular', width, height, ...props }: SkeletonProps) {
  const baseStyles = 'animate-pulse bg-primary-200 rounded'

  const variants = {
    text: 'h-4 rounded',
    circular: 'rounded-full',
    rectangular: 'rounded-lg',
    card: 'rounded-xl',
    product: 'rounded-xl aspect-[3/4]',
  }

  return (
    <div
      className={cn(baseStyles, variants[variant], className)}
      style={{ width, height }}
      {...props}
    />
  )
}

export function ProductCardSkeleton() {
  return (
    <div className="group relative flex flex-col h-full">
      <Skeleton variant="product" className="mb-4" />
      <div className="space-y-2 flex-1">
        <Skeleton variant="text" width="60%" className="h-5" />
        <Skeleton variant="text" width="40%" className="h-4" />
        <Skeleton variant="text" width="30%" className="h-5" />
      </div>
    </div>
  )
}

export function ProductGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <div className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
      {Array.from({ length: count }, (_, i) => (
        <ProductCardSkeleton key={i} />
      ))}
    </div>
  )
}

export function PageSkeleton() {
  return (
    <div className="space-y-12 animate-pulse">
      <Skeleton variant="text" width="30%" className="h-8 mx-auto" />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[1, 2, 3, 4, 5, 6].map(i => (
          <div key={i} className="space-y-3">
            <Skeleton variant="product" />
            <Skeleton variant="text" width="70%" className="h-5" />
            <Skeleton variant="text" width="40%" className="h-4" />
            <Skeleton variant="text" width="30%" className="h-5" />
          </div>
        ))}
      </div>
    </div>
  )
}