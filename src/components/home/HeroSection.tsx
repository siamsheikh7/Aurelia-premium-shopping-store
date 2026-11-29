'use client'

import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { cn } from '@/lib/utils/cn'
import type { Banner } from '@/lib/data/banners'

interface HeroSectionProps {
  banner?: Banner
}

export function HeroSection({ banner }: HeroSectionProps) {
  const backgroundImage = banner?.image || 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=1920&h=1080&fit=crop'

  return (
    <section className="relative min-h-[90vh] lg:min-h-[100vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src={backgroundImage}
          alt=""
          fill
          className="object-cover"
          priority
          sizes="100vw"
          quality={90}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-primary-950/80 via-primary-950/60 to-transparent" />
      </div>

      <div className="relative z-10 container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          className="max-w-3xl lg:max-w-4xl"
        >
          {banner?.subtitle && (
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
              className="inline-block px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-sm text-white text-sm font-medium mb-6"
            >
              {banner.subtitle}
            </motion.span>
          )}

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
            className="font-display font-medium tracking-tight text-white text-display-xl lg:text-display-lg mb-6 leading-tight"
          >
            {banner?.title || 'The Winter Collection'}
          </motion.h1>

          {banner?.description && (
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4, ease: [0.4, 0, 0.2, 1] }}
              className="text-lg lg:text-xl text-white/80 max-w-2xl mb-10 leading-relaxed"
            >
              {banner.description}
            </motion.p>
          )}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5, ease: [0.4, 0, 0.2, 1] }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Link
              href={banner?.link || '/collections/winter'}
              className={cn(
                'inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg font-medium text-lg transition-all',
                'bg-white text-primary-900 hover:bg-white/90 shadow-xl'
              )}
            >
              {banner?.linkText || 'Shop Collection'}
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/about"
              className={cn(
                'inline-flex items-center justify-center gap-2 px-8 py-4 rounded-lg font-medium text-lg transition-all',
                'bg-white/10 backdrop-blur-sm text-white border border-white/20 hover:bg-white/20'
              )}
            >
              Our Story
            </Link>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6, ease: [0.4, 0, 0.2, 1] }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce"
        aria-hidden="true"
      >
        <svg className="w-6 h-6 text-white/60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </motion.div>
    </section>
  )
}