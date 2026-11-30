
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
  const backgroundImage =
    banner?.image ||
    'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=1920&h=1080&fit=crop'

  return (
    <section className="relative mt-0 flex min-h-[450px] h-[calc(100vh-130px)] max-h-[900px] items-center overflow-hidden lg:min-h-[680px]">

      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src={backgroundImage}
          alt=""
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
          quality={90}
        />

        {/* Image Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary-950/80 via-primary-950/60 to-transparent" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 container mx-auto px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.8,
            ease: [0.4, 0, 0.2, 1],
          }}
          className="max-w-3xl lg:max-w-4xl"
        >

          {/* Subtitle */}
          {banner?.subtitle && (
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.2,
                ease: [0.4, 0, 0.2, 1],
              }}
              className="mb-6 inline-block rounded-full bg-white/10 px-4 py-1.5 text-sm font-medium text-white backdrop-blur-sm"
            >
              {banner.subtitle}
            </motion.span>
          )}

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.3,
              ease: [0.4, 0, 0.2, 1],
            }}
            className="mb-6 font-display text-display-lg font-medium leading-tight tracking-tight text-white lg:text-display-lg"
          >
            {banner?.title || 'The Winter Collection'}
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.4,
              ease: [0.4, 0, 0.2, 1],
            }}
            className="mb-10 max-w-2xl text-sm leading-relaxed text-white/80 lg:text-sm"
          >
            {banner?.description ||
              'Discover timeless elegance and refined style with our exclusive collection, thoughtfully curated for those who appreciate luxury.'}
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              delay: 0.5,
              ease: [0.4, 0, 0.2, 1],
            }}
            className="flex flex-col gap-4 sm:flex-row"
          >
            <Link
              href={banner?.link || '/collections/winter'}
              className={cn(
                'group inline-flex items-center justify-center gap-3 rounded-lg px-6 py-3 text-lg font-medium transition-all duration-300',
                'bg-white text-primary-900 shadow-xl hover:bg-white/90'
              )}
            >
              {banner?.linkText || 'Shop Collection'}

              <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>

            <Link
              href="/about"
              className={cn(
                'inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-lg font-medium transition-all duration-300',
                'border border-white/20 bg-white/10 text-white backdrop-blur-sm hover:bg-white/20'
              )}
            >
              Our Story
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.8,
          delay: 0.6,
          ease: [0.4, 0, 0.2, 1],
        }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce"
        aria-hidden="true"
      >
        <svg
          className="h-6 w-6 text-white/60"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </motion.div>
    </section>
  )
}
