'use client'

import { Minus, Plus } from 'lucide-react'
import { cn } from '@/lib/utils/cn'

interface QuantitySelectorProps {
  value: number
  onChange: (value: number) => void
  min?: number
  max?: number
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function QuantitySelector({ value, onChange, min = 1, max = 99, size = 'md', className }: QuantitySelectorProps) {
  const sizes = {
    sm: { btn: 'p-1.5', icon: 'w-3.5 h-3.5', input: 'w-12 text-sm' },
    md: { btn: 'p-2', icon: 'w-4 h-4', input: 'w-14 text-base' },
    lg: { btn: 'p-2.5', icon: 'w-5 h-5', input: 'w-16 text-lg' },
  }

  const s = sizes[size]

  const handleDecrement = () => {
    if (value > min) onChange(value - 1)
  }

  const handleIncrement = () => {
    if (value < max) onChange(value + 1)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = parseInt(e.target.value) || min
    onChange(Math.min(Math.max(newValue, min), max))
  }

  const handleBlur = (e: React.FocusEvent<HTMLInputElement>) => {
    const newValue = parseInt(e.target.value) || min
    onChange(Math.min(Math.max(newValue, min), max))
  }

  return (
    <div className={cn('flex items-center border border-primary-200 rounded-lg overflow-hidden', className)}>
      <button
        type="button"
        onClick={handleDecrement}
        disabled={value <= min}
        className={cn(
          'flex items-center justify-center text-primary-600 hover:text-primary-900 hover:bg-primary-50',
          'transition-colors disabled:opacity-30 disabled:cursor-not-allowed',
          s.btn
        )}
        aria-label="Decrease quantity"
      >
        <Minus className={s.icon} />
      </button>
      <input
        type="number"
        value={value}
        onChange={handleInputChange}
        onBlur={handleBlur}
        min={min}
        max={max}
        className={cn(
          'text-center border-x border-primary-200 bg-white',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500',
          'appearance-none [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none',
          s.input
        )}
        aria-label="Quantity"
      />
      <button
        type="button"
        onClick={handleIncrement}
        disabled={value >= max}
        className={cn(
          'flex items-center justify-center text-primary-600 hover:text-primary-900 hover:bg-primary-50',
          'transition-colors disabled:opacity-30 disabled:cursor-not-allowed',
          s.btn
        )}
        aria-label="Increase quantity"
      >
        <Plus className={s.icon} />
      </button>
    </div>
  )
}