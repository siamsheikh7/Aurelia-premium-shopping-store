export interface Banner {
  id: string
  title: string
  subtitle?: string
  description?: string
  image: string
  link: string
  linkText: string
  position: 'hero' | 'promo' | 'category' | 'featured'
  startDate: string
  endDate: string
  isActive: boolean
  order: number
}

export const banners: Banner[] = [
  {
    id: 'banner-1',
    title: 'The Winter Collection',
    subtitle: 'Discover timeless pieces crafted for the season',
    description: 'From luxurious cashmere to tailored wool coats, our winter collection brings together the finest materials and craftsmanship.',
    image: 'https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=1920&h=1080&fit=crop',
    link: '/collections/winter',
    linkText: 'Shop Collection',
    position: 'hero',
    startDate: '2024-11-01T00:00:00Z',
    endDate: '2025-02-28T23:59:59Z',
    isActive: true,
    order: 1,
  },
  {
    id: 'banner-2',
    title: 'Italian Leather Goods',
    subtitle: 'Handcrafted in Florence',
    description: 'Explore our curated selection of bags, wallets, and accessories made by master artisans using centuries-old techniques.',
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=1920&h=1080&fit=crop',
    link: '/categories/accessories/bags',
    linkText: 'View Collection',
    position: 'promo',
    startDate: '2024-11-01T00:00:00Z',
    endDate: '2025-01-31T23:59:59Z',
    isActive: true,
    order: 1,
  },
  {
    id: 'banner-3',
    title: 'Merino Essentials',
    subtitle: 'Nature\'s performance fabric',
    description: 'Temperature-regulating, odor-resistant, and incredibly soft. Experience the versatility of premium Merino wool.',
    image: 'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=1920&h=1080&fit=crop',
    link: '/categories/women/knitwear',
    linkText: 'Shop Merino',
    position: 'promo',
    startDate: '2024-11-01T00:00:00Z',
    endDate: '2025-03-31T23:59:59Z',
    isActive: true,
    order: 2,
  },
  {
    id: 'banner-4',
    title: 'The Gift Edit',
    subtitle: 'Thoughtful gifts for every occasion',
    description: 'Curated gift sets, luxury accessories, and timeless pieces presented in our signature packaging.',
    image: 'https://images.unsplash.com/photo-1607522370275-f14206abe5d3?w=1920&h=1080&fit=crop',
    link: '/collections/gifts',
    linkText: 'Explore Gifts',
    position: 'featured',
    startDate: '2024-11-15T00:00:00Z',
    endDate: '2025-01-15T23:59:59Z',
    isActive: true,
    order: 1,
  },
  {
    id: 'banner-5',
    title: 'Japanese Selvedge Denim',
    subtitle: 'Woven on vintage shuttle looms',
    description: 'Raw denim that tells your story. Each pair develops a unique patina with wear, becoming truly yours.',
    image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=1920&h=1080&fit=crop',
    link: '/categories/men/denim',
    linkText: 'Shop Denim',
    position: 'category',
    startDate: '2024-10-01T00:00:00Z',
    endDate: '2025-06-30T23:59:59Z',
    isActive: true,
    order: 1,
  },
]

export const getActiveBanners = (position?: Banner['position']): Banner[] => {
  const now = new Date()
  return banners
    .filter(b => b.isActive && new Date(b.startDate) <= now && new Date(b.endDate) >= now)
    .filter(b => !position || b.position === position)
    .sort((a, b) => a.order - b.order)
}