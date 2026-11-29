'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import type { Banner } from '@/lib/data/banners'

interface PromotionalBannersProps {
  banners: Banner[]
}

export function PromotionalBanners({ banners }: PromotionalBannersProps) {
  if (!banners.length) return null

  return (
    <section className="py-8 lg:py-12" aria-label="Promotional banners">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {banners.map((banner, index) => (
            <motion.article
              key={banner.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-100px' }}
              transition={{ duration: 0.5, delay: index * 0.1, ease: [0.4, 0, 0.2, 1] }}
              className="relative aspect-[4/3] lg:aspect-[3/2] rounded-2xl overflow-hidden"
            >
              <Link
                href={banner.link}
                className="absolute inset-0"
                aria-label={banner.title}
              >
                <Image
                  src={banner.image}
                  alt=""
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                <div className="absolute inset-0 bg-gradient-to-r from-primary-950/60 via-primary-950/30 to-transparent" />
              </Link>

              <div className="absolute inset-0 p-8 lg:p-12 flex flex-col justify-center">
                <span className="inline-block px-3 py-1 rounded-full bg-white/10 backdrop-blur-sm text-white text-sm font-medium mb-4 w-fit">
                  {banner.subtitle}
                </span>
                <h3 className="font-display font-medium tracking-tight text-white text-xl lg:text-2xl lg:text-3xl mb-3">
                  {banner.title}
                </h3>
                {banner.description && (
                  <p className="text-white/80 text-base lg:text-lg max-w-md mb-6 leading-relaxed">
                    {banner.description}
                  </p>
                )}
                <Link
                  href={banner.link}
                  className="inline-flex items-center gap-2 w-fit px-6 py-3 rounded-lg bg-white text-primary-900 font-medium hover:bg-white/90 transition-colors"
                >
                  {banner.linkText}
                  <svg className="w-4 h-4 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}