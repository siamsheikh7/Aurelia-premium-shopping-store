
'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import Image from 'next/image'
import { ChevronRight } from 'lucide-react'
import type { Category } from '@/types/product'

interface CategoriesPageProps {
  categories: Category[]
}

type CategoryLinkData = {
  id: string
  href?: string | null
  slug?: string | null
}

function getCategoryHref(category: CategoryLinkData): string {
  if (typeof category.href === 'string' && category.href.trim()) {
    return category.href
  }

  const slug =
    typeof category.slug === 'string' && category.slug.trim()
      ? category.slug
      : category.id

  return `/categories/${encodeURIComponent(slug)}`
}

export function CategoriesPage({ categories }: CategoriesPageProps) {
  const topCategories = categories.filter(
    category => category.featured
  )

  return (
    <div className="py-8 lg:py-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <h1 className="font-display font-medium tracking-tight text-primary-900 text-display-md lg:text-display-lg mb-4">
            All Categories
          </h1>

          <p className="text-body-lg text-primary-600">
            Explore our complete range of curated collections across every category.
          </p>
        </motion.div>

        <div className="space-y-16 lg:space-y-20">
          {topCategories.map((category, catIndex) => {
            const categoryHref = getCategoryHref(category)

            return (
              <motion.section
                key={category.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{
                  duration: 0.5,
                  delay: catIndex * 0.1,
                  ease: [0.4, 0, 0.2, 1],
                }}
              >
                <div className="flex items-end justify-between gap-4 mb-8">
                  <div>
                    <Link
                      href={categoryHref}
                      className="inline-flex items-center gap-2 text-primary-500 hover:text-primary-900 transition-colors text-sm font-medium mb-2"
                    >
                      {category.name}
                      <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </Link>

                    <h2 className="font-display font-medium tracking-tight text-primary-900 text-display-sm lg:text-display-md">
                      {category.name}
                    </h2>
                  </div>

                  <Link
                    href={categoryHref}
                    className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-lg border-2 border-primary-900 text-primary-900 font-medium hover:bg-primary-50 transition-colors"
                  >
                    View All
                    <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </div>

                {category.children && category.children.length > 0 ? (
                  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
                    {category.children.map((subCategory, subIndex) => {
                      const subCategoryHref = getCategoryHref(subCategory)

                      return (
                        <motion.article
                          key={subCategory.id}
                          initial={{ opacity: 0, y: 20 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, margin: '-50px' }}
                          transition={{
                            duration: 0.4,
                            delay: subIndex * 0.05,
                            ease: [0.4, 0, 0.2, 1],
                          }}
                          className="group relative"
                        >
                          <Link
                            href={subCategoryHref}
                            className="block aspect-square rounded-2xl overflow-hidden bg-primary-100"
                            aria-label={`Shop ${subCategory.name}`}
                          >
                            <Image
                              src={subCategory.image}
                              alt=""
                              fill
                              className="object-cover transition-transform duration-700 group-hover:scale-105"
                              sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 16vw"
                            />

                            <div className="absolute inset-0 bg-gradient-to-t from-primary-950/70 via-primary-950/20 to-transparent" />

                            <div className="absolute inset-0 p-6 flex flex-col justify-end">
                              <h3 className="font-display font-medium text-white text-lg lg:text-xl mb-1">
                                {subCategory.name}
                              </h3>

                              <p className="text-white/70 text-sm">
                                {subCategory.productCount}{' '}
                                {subCategory.productCount === 1 ? 'item' : 'items'}
                              </p>
                            </div>
                          </Link>
                        </motion.article>
                      )
                    })}
                  </div>
                ) : (
                  <Link
                    href={categoryHref}
                    className="block aspect-[3/2] max-w-xl rounded-2xl overflow-hidden bg-primary-100"
                    aria-label={`Shop ${category.name}`}
                  >
                    <Image
                      src={category.image}
                      alt=""
                      fill
                      className="object-cover transition-transform duration-700 hover:scale-105"
                      sizes="(max-width: 640px) 100vw, 50vw"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-primary-950/70 via-primary-950/20 to-transparent" />

                    <div className="absolute inset-0 p-8 lg:p-12 flex flex-col justify-end">
                      <h3 className="font-display font-medium text-white text-2xl lg:text-3xl mb-2">
                        {category.name}
                      </h3>

                      <p className="text-white/70 text-base lg:text-lg mb-6 max-w-md">
                        {category.description}
                      </p>

                      <span className="inline-flex items-center gap-2 w-fit px-6 py-3 rounded-lg bg-white text-primary-900 font-medium hover:bg-white/90 transition-colors">
                        Shop {category.name}
                        <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                )}

                <motion.div
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  className="text-center sm:text-left mt-8 sm:hidden"
                >
                  <Link
                    href={categoryHref}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border-2 border-primary-900 text-primary-900 font-medium hover:bg-primary-50 transition-colors"
                  >
                    View All {category.name}
                    <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                  </Link>
                </motion.div>
              </motion.section>
            )
          })}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="text-center py-12 border-t border-primary-100"
          >
            <Link
              href="/products"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-lg bg-primary-900 text-white font-medium hover:bg-primary-800 transition-colors"
            >
              View All Products
              <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
