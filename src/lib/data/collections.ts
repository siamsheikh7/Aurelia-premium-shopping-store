import type { Collection } from '@/types/product'

export const collections: Collection[] = [
  {
    id: 'coll-1',
    name: 'The Winter Collection',
    slug: 'winter',
    description: 'Curated pieces for the coldest months. Luxurious cashmere, tailored wool coats, and refined layering essentials.',
    image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=1200&h=800&fit=crop',
    productIds: ['prod-1', 'prod-4', 'prod-8', 'prod-17', 'prod-23', 'prod-27'],
    featured: true,
  },
  {
    id: 'coll-2',
    name: 'Italian Craftsmanship',
    slug: 'italian-craftsmanship',
    description: 'Handcrafted in Italy by master artisans. Leather goods, footwear, and accessories made using centuries-old techniques.',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=1200&h=800&fit=crop',
    productIds: ['prod-5', 'prod-7', 'prod-12', 'prod-16', 'prod-18', 'prod-24'],
    featured: true,
  },
  {
    id: 'coll-3',
    name: 'Merino Essentials',
    slug: 'merino-essentials',
    description: 'Nature\'s performance fabric. Temperature-regulating, odor-resistant, and incredibly soft pieces for everyday wear.',
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=1200&h=800&fit=crop',
    productIds: ['prod-1', 'prod-4', 'prod-11', 'prod-20', 'prod-25'],
    featured: true,
  },
  {
    id: 'coll-4',
    name: 'The Gift Edit',
    slug: 'gifts',
    description: 'Thoughtful gifts for every occasion. Curated sets, luxury accessories, and timeless pieces in signature packaging.',
    image: 'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=1200&h=800&fit=crop',
    productIds: ['prod-6', 'prod-13', 'prod-14', 'prod-19', 'prod-21', 'prod-26'],
    featured: true,
  },
  {
    id: 'coll-5',
    name: 'Japanese Denim',
    slug: 'japanese-denim',
    description: 'Raw selvedge denim woven on vintage shuttle looms in Japan. Each pair develops a unique patina with wear.',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=1200&h=800&fit=crop',
    productIds: ['prod-10'],
    featured: false,
  },
  {
    id: 'coll-6',
    name: 'Home & Living',
    slug: 'home-living',
    description: 'Elevated essentials for your living space. Throws, fragrance, and ceramics crafted with the same attention to detail.',
    image: 'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=1200&h=800&fit=crop',
    productIds: ['prod-29', 'prod-30'],
    featured: false,
  },
]

export const getCollectionBySlug = (slug: string): Collection | undefined => {
  return collections.find(c => c.slug === slug)
}

export const getFeaturedCollections = (): Collection[] => {
  return collections.filter(c => c.featured)
}

export const getAllCollections = (): Collection[] => {
  return collections
}