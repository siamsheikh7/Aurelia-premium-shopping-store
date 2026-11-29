import { Metadata } from 'next'
import { HeroSection } from '@/components/home/HeroSection'
import { FeaturedCategories } from '@/components/home/FeaturedCategories'
import { ProductSection } from '@/components/home/ProductSection'
import { PromotionalBanners } from '@/components/home/PromotionalBanners'
import { Testimonials } from '@/components/home/Testimonials'
import { NewsletterSection } from '@/components/home/NewsletterSection'
import { productApi } from '@/lib/api/product-api'
import { getActiveBanners } from '@/lib/data/banners'
import { getCategoryTree } from '@/lib/data/categories'

export const metadata: Metadata = {
  title: 'Curated Luxury for the Modern Wardrobe',
  description: 'Discover exceptional materials, timeless design, and masterful craftsmanship. Shop premium womenswear, menswear, shoes, accessories, and home essentials.',
}

export default async function HomePage() {
  const [trendingProducts, newArrivals, bestSellers, categories, banners] = await Promise.all([
    productApi.getTrendingProducts(8),
    productApi.getNewArrivals(8),
    productApi.getBestSellingProducts(8),
    getCategoryTree(),
    getActiveBanners(),
  ])

  const heroBanner = banners.find(b => b.position === 'hero')
  const promoBanners = banners.filter(b => b.position === 'promo')
  const categoryBanners = banners.filter(b => b.position === 'category')
  const featuredBanners = banners.filter(b => b.position === 'featured')

  return (
    <div className="flex flex-col">
      <HeroSection banner={heroBanner} />
      <FeaturedCategories categories={categories} />
      <PromotionalBanners banners={promoBanners} />
      <ProductSection
        title="Trending Now"
        subtitle="Our most sought-after pieces this season"
        products={trendingProducts}
        viewAllHref="/products?sort=popularity"
      />
      <PromotionalBanners banners={categoryBanners} />
      <ProductSection
        title="New Arrivals"
        subtitle="Fresh additions to our curated collection"
        products={newArrivals}
        viewAllHref="/products?sort=newest"
      />
      <PromotionalBanners banners={featuredBanners} />
      <ProductSection
        title="Best Sellers"
        subtitle="Customer favorites that never go out of style"
        products={bestSellers}
        viewAllHref="/products?sort=popularity"
      />
      <Testimonials />
      <NewsletterSection />
    </div>
  )
}