'use client'

import { useState, useEffect, useRef } from 'react'
import { formatPrice } from '@/lib/utils/format'

interface PriceRangeSliderProps {
  min: number
  max: number
  value: [number, number]
  onChange: (value: [number, number]) => void
  step?: number
}

export function PriceRangeSlider({ min, max, value, onChange, step = 10 }: PriceRangeSliderProps) {
  const [localValue, setLocalValue] = useState(value)
  const [inputs, setInputs] = useState({ min: value[0], max: value[1] })
  const trackRef = useRef<HTMLDivElement>(null)
  const thumbMinRef = useRef<HTMLButtonElement>(null)
  const thumbMaxRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    setLocalValue(value)
    setInputs({ min: value[0], max: value[1] })
  }, [value])

  useEffect(() => {
    const handler = setTimeout(() => {
      onChange(localValue)
    }, 150)
    return () => clearTimeout(handler)
  }, [localValue, onChange])

  const getPercent = (val: number) => ((val - min) / (max - min)) * 100

  const minPercent = getPercent(localValue[0])
  const maxPercent = getPercent(localValue[1])

  const updateFromInput = (type: 'min' | 'max', val: number) => {
    const clamped = Math.max(min, Math.min(max, val))
    if (type === 'min') {
      const newMin = Math.min(clamped, localValue[1] - step)
      setLocalValue([newMin, localValue[1]])
      setInputs(prev => ({ ...prev, min: newMin }))
    } else {
      const newMax = Math.max(clamped, localValue[0] + step)
      setLocalValue([localValue[0], newMax])
      setInputs(prev => ({ ...prev, max: newMax }))
    }
  }

  const handleMouseDown = (type: 'min' | 'max', e: React.MouseEvent) => {
    e.preventDefault()
    const moveHandler = (moveEvent: MouseEvent) => {
      if (!trackRef.current) return
      const rect = trackRef.current.getBoundingClientRect()
      const percent = Math.max(0, Math.min(1, (moveEvent.clientX - rect.left) / rect.width))
      const newVal = min + percent * (max - min)
      const stepped = Math.round(newVal / step) * step
      updateFromInput(type, stepped)
    }
    const upHandler = () => {
      window.removeEventListener('mousemove', moveHandler)
      window.removeEventListener('mouseup', upHandler)
    }
    window.addEventListener('mousemove', moveHandler)
    window.addEventListener('mouseup', upHandler)
  }

  const handleKeyDown = (type: 'min' | 'max', e: React.KeyboardEvent) => {
    const increment = e.shiftKey ? step * 5 : step
    if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
      e.preventDefault()
      updateFromInput(type, localValue[type === 'min' ? 0 : 1] + increment)
    }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
      e.preventDefault()
      updateFromInput(type, localValue[type === 'min' ? 0 : 1] - increment)
    }
    if (e.key === 'Home') {
      e.preventDefault()
      updateFromInput(type, min)
    }
    if (e.key === 'End') {
      e.preventDefault()
      updateFromInput(type, max)
    }
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between gap-2">
        <div className="flex-1">
          <label htmlFor="price-min" className="sr-only">Minimum price</label>
          <input
            id="price-min"
            type="number"
            value={inputs.min}
            onChange={e => updateFromInput('min', parseInt(e.target.value) || min)}
            onBlur={e => updateFromInput('min', parseInt(e.target.value) || min)}
            min={min}
            max={localValue[1] - step}
            step={step}
            className="w-full px-3 py-2 text-sm text-primary-900 bg-primary-50 border border-primary-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
            aria-label="Minimum price"
          />
        </div>
        <span className="text-primary-400 px-2">–</span>
        <div className="flex-1">
          <label htmlFor="price-max" className="sr-only">Maximum price</label>
          <input
            id="price-max"
            type="number"
            value={inputs.max}
            onChange={e => updateFromInput('max', parseInt(e.target.value) || max)}
            onBlur={e => updateFromInput('max', parseInt(e.target.value) || max)}
            min={localValue[0] + step}
            max={max}
            step={step}
            className="w-full px-3 py-2 text-sm text-primary-900 bg-primary-50 border border-primary-200 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
            aria-label="Maximum price"
          />
        </div>
      </div>

      <div className="relative" style={{ height: '32px' }}>
        <div
          ref={trackRef}
          className="absolute top-1/2 left-0 right-0 h-1 -translate-y-1/2 bg-primary-200 rounded-full"
          role="slider"
          aria-label="Price range"
          aria-valuemin={min}
          aria-valuemax={max}
        >
          <div
            className="absolute h-full rounded-full bg-accent-500"
            style={{ left: `${minPercent}%`, right: `${100 - maxPercent}%` }}
          />
        </div>

        <button
          ref={thumbMinRef}
          type="button"
          onMouseDown={e => handleMouseDown('min', e)}
          onKeyDown={e => handleKeyDown('min', e)}
          className="absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white border-2 border-accent-500 shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 transition-transform"
          style={{ left: `calc(${minPercent}% - 10px)` }}
          aria-label={`Minimum price: ${formatPrice(localValue[0])}`}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={localValue[0]}
          tabIndex={0}
        />

        <button
          ref={thumbMaxRef}
          type="button"
          onMouseDown={e => handleMouseDown('max', e)}
          onKeyDown={e => handleKeyDown('max', e)}
          className="absolute top-1/2 -translate-y-1/2 w-5 h-5 rounded-full bg-white border-2 border-accent-500 shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500 focus-visible:ring-offset-2 transition-transform"
          style={{ left: `calc(${maxPercent}% - 10px)` }}
          aria-label={`Maximum price: ${formatPrice(localValue[1])}`}
          aria-valuemin={min}
          aria-valuemax={max}
          aria-valuenow={localValue[1]}
          tabIndex={0}
        />
      </div>

      <div className="flex justify-between text-xs text-primary-400">
        <span>{formatPrice(min)}</span>
        <span>{formatPrice(max)}</span>
      </div>
    </div>
  )
}