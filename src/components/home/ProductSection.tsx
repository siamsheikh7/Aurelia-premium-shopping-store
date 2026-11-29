'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { ProductCard } from '@/components/products/ProductCard'
import { cn } from '@/lib/utils/cn'
import type { Product } from '@/types/product'

interface ProductSectionProps {
  title: string
  subtitle?: string
  products: Product[]
  viewAllHref?: string
  variant?: 'default' | 'featured'
}

export function ProductSection({ title, subtitle, products, viewAllHref, variant = 'default' }: ProductSectionProps) {
  const displayProducts = variant === 'featured' ? products.slice(0, 4) : products.slice(0, 8)

  return (
    <section className="py-16 lg:py-24" aria-labelledby={title.toLowerCase().replace(/\s+/g, '-')}>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12"
        >
          <div>
            <h2 id={title.toLowerCase().replace(/\s+/g, '-')} className="font-display font-medium tracking-tight text-primary-900 text-display-sm lg:text-display-md mb-2">
              {title}
            </h2>
            {subtitle && (
              <p className="text-body text-primary-600">{subtitle}</p>
            )}
          </div>
          {viewAllHref && (
            <Link
              href={viewAllHref}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg text-primary-900 font-medium hover:text-accent-600 transition-colors"
            >
              View All
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
            </Link>
          )}
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, margin: '-100px' }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          className={cn(
            'grid gap-6 lg:gap-8',
            variant === 'featured'
              ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-4'
              : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5'
          )}
        >
          {displayProducts.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ duration: 0.4, delay: index * 0.06, ease: [0.4, 0, 0.2, 1] }}
            >
              {variant === 'featured' ? (
                <ProductCard product={product} variant="featured" />
              ) : (
                <ProductCard product={product} />
              )}
            </motion.div>
          ))}
        </motion.div>

        {displayProducts.length === 0 && (
          <div className="text-center py-16">
            <p className="text-primary-500">No products available in this category.</p>
          </div>
        )}
      </div>
    </section>
  )
}