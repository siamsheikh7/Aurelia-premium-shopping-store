'use client'

import { Star } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

interface RatingStarsProps {
  rating: number
  maxRating?: number
  size?: 'sm' | 'md' | 'lg'
  showValue?: boolean
  interactive?: boolean
  onChange?: (rating: number) => void
  className?: string
}

export function RatingStars({
  rating,
  maxRating = 5,
  size = 'md',
  showValue = false,
  interactive = false,
  onChange,
  className,
}: RatingStarsProps) {
  const sizes = {
    sm: 'w-3 h-3',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  }

  const starSize = sizes[size]

  const stars = Array.from({ length: maxRating }, (_, i) => {
    const starValue = i + 1
    const isFull = starValue <= Math.floor(rating)
    const isHalf = starValue === Math.ceil(rating) && rating % 1 !== 0

    return (
      <button
        key={i}
        type="button"
        onClick={() => interactive && onChange?.(starValue)}
        onKeyDown={e => {
          if (!interactive) return
          if (e.key === 'ArrowRight' && starValue < maxRating) onChange?.(starValue + 1)
          if (e.key === 'ArrowLeft' && starValue > 1) onChange?.(starValue - 1)
        }}
        disabled={!interactive}
        className={cn(
          'flex items-center',
          interactive && 'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-1 rounded',
          !interactive && 'cursor-default'
        )}
        aria-label={interactive ? `${starValue} out of ${maxRating} stars` : undefined}
      >
        <Star
          className={cn(
            starSize,
            isFull ? 'fill-accent-500 text-accent-500' : isHalf ? 'fill-accent-500/50 text-accent-500' : 'text-primary-200'
          )}
        />
      </button>
    )
  })

  return (
    <div className={cn('flex items-center gap-0.5', className)}>
      <div className="flex items-center" role="img" aria-label={`${rating} out of ${maxRating} stars`}>
        {stars}
      </div>
      {showValue && (
        <span className="ml-2 text-sm font-medium text-primary-900">{rating.toFixed(1)}</span>
      )}
    </div>
  )
}

export function RatingSummary({ rating, reviewCount, maxRating = 5 }: { rating: number; reviewCount: number; maxRating?: number }) {
  return (
    <div className="flex items-center gap-3">
      <RatingStars rating={rating} maxRating={maxRating} size="lg" showValue />
      <span className="text-sm text-primary-500">({reviewCount} {reviewCount === 1 ? 'review' : 'reviews'})</span>
    </div>
  )
}