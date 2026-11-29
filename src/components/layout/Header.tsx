
'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import {
  Search,
  Menu,
  X,
  ShoppingBag,
  Heart,
  User,
  ChevronDown,
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

import { cn } from '@/lib/utils/cn'
import { useCartStore } from '@/lib/store/cart-store'
import { useWishlistStore } from '@/lib/store/wishlist-store'

const categories = [
  {
    name: 'Women',
    href: '/categories/women',
    subCategories: ['Knitwear', 'Tops & Blouses', 'Bottoms', 'Outerwear'],
  },
  {
    name: 'Men',
    href: '/categories/men',
    subCategories: [
      'Shirts',
      'Denim',
      'Knitwear',
      'Suits & Tailoring',
      'Shorts',
      'Outerwear',
    ],
  },
  {
    name: 'Shoes',
    href: '/categories/shoes',
    subCategories: ['Boots', 'Loafers', 'Sneakers', 'Dress Shoes'],
  },
  {
    name: 'Accessories',
    href: '/categories/accessories',
    subCategories: [
      'Bags',
      'Jewelry',
      'Wallets',
      'Scarves',
      'Ties',
      'Belts',
      'Hats',
    ],
  },
  {
    name: 'Sport',
    href: '/categories/sport',
    subCategories: ['Base Layers', 'Outerwear'],
  },
  {
    name: 'Home',
    href: '/categories/home',
    subCategories: ['Throws', 'Fragrance'],
  },
]

const popularSearches = [
  'Cashmere',
  'Merino Wool',
  'Silk',
  'Leather Tote',
  'Chelsea Boots',
  'Selvedge Denim',
]

type Category = (typeof categories)[number]

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null)

  const { itemCount } = useCartStore()
  const { itemCount: wishlistCount } = useWishlistStore()

  // Scroll listener - runs only in the browser
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)
    }

    handleScroll()

    window.addEventListener('scroll', handleScroll, { passive: true })

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false)
        setSearchOpen(false)
        setActiveDropdown(null)
      }

      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault()
        setSearchOpen(true)
      }
    }

    window.addEventListener('keydown', handleKeyDown)

    return () => {
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  const handleMobileMenuToggle = () => {
    setIsMobileMenuOpen((previous) => !previous)
    setActiveDropdown(null)
  }

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false)
    setActiveDropdown(null)
  }

  return (
    <>
      <header
        className={cn(
          'fixed top-0 left-0 right-0 z-40 transition-all duration-300',
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm'
            : 'bg-transparent'
        )}
      >
        <AnnouncementBar />

        <nav className="relative" aria-label="Main navigation">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16 lg:h-20 gap-4">

              {/* Logo and mobile menu */}
              <div className="flex items-center gap-6 flex-1 lg:flex-none">
                <button
                  type="button"
                  onClick={handleMobileMenuToggle}
                  className="lg:hidden p-2 rounded-lg text-primary-900 hover:bg-primary-100 transition-colors"
                  aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                  aria-expanded={isMobileMenuOpen}
                >
                  {isMobileMenuOpen ? (
                    <X className="w-6 h-6" />
                  ) : (
                    <Menu className="w-6 h-6" />
                  )}
                </button>

                <Link
                  href="/"
                  className="flex items-center gap-2 lg:ml-4"
                  aria-label="AURELIA Home"
                >
                  <span className="text-xl lg:text-2xl font-display font-medium tracking-tight text-primary-900">
                    AURELIA
                  </span>
                </Link>
              </div>

              {/* Desktop navigation */}
              <div className="hidden lg:flex-1 lg:flex lg:justify-center">
                <div className="flex items-center gap-8">
                  {categories.map((category) => (
                    <DropdownCategory
                      key={category.name}
                      category={category}
                      activeDropdown={activeDropdown}
                      setActiveDropdown={setActiveDropdown}
                    />
                  ))}
                </div>
              </div>

              {/* Header actions */}
              <div className="flex items-center gap-2 lg:gap-4 flex-1 lg:flex-none lg:justify-end">

                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg bg-primary-50 text-primary-500 hover:bg-primary-100 transition-colors lg:px-4 lg:py-2.5"
                  aria-label="Search"
                  aria-expanded={searchOpen}
                >
                  <Search className="w-5 h-5" />
                  <span className="hidden sm:inline text-sm font-medium">
                    Search
                  </span>
                </button>

                {/* Wishlist */}
                <Link
                  href="/wishlist"
                  className="relative p-2 rounded-lg text-primary-600 hover:bg-primary-50 hover:text-primary-900 transition-colors lg:p-2.5"
                  aria-label={`Wishlist ${wishlistCount > 0 ? `(${wishlistCount})` : ''}`}
                >
                  <Heart className="w-5 h-5 lg:w-6 lg:h-6" />

                  {wishlistCount > 0 && (
                    <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 bg-accent-500 text-white text-xs font-semibold rounded-full flex items-center justify-center">
                      {wishlistCount > 9 ? '9+' : wishlistCount}
                    </span>
                  )}
                </Link>

                {/* Cart */}
                <Link
                  href="/cart"
                  className="relative p-2 rounded-lg text-primary-600 hover:bg-primary-50 hover:text-primary-900 transition-colors lg:p-2.5"
                  aria-label={`Cart ${itemCount > 0 ? `(${itemCount})` : ''}`}
                >
                  <ShoppingBag className="w-5 h-5 lg:w-6 lg:h-6" />

                  {itemCount > 0 && (
                    <span className="absolute -top-1 -right-1 min-w-4 h-4 px-1 bg-primary-900 text-white text-xs font-semibold rounded-full flex items-center justify-center">
                      {itemCount > 9 ? '9+' : itemCount}
                    </span>
                  )}
                </Link>

                {/* Account */}
                <Link
                  href="/login"
                  className="hidden lg:flex items-center gap-2 px-4 py-2 rounded-lg text-primary-900 hover:bg-primary-50 transition-colors"
                  aria-label="Account"
                >
                  <User className="w-5 h-5" />
                  <span className="text-sm font-medium">Account</span>
                </Link>

                <button
                  type="button"
                  onClick={handleMobileMenuToggle}
                  className="lg:hidden p-2 rounded-lg text-primary-600 hover:bg-primary-50 transition-colors"
                  aria-label="Account menu"
                >
                  <User className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Mobile navigation */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="lg:hidden border-t border-primary-100 bg-white overflow-hidden"
              >
                <div className="container mx-auto px-4 py-6 space-y-6">

                  <button
                    type="button"
                    onClick={() => {
                      setSearchOpen(true)
                      closeMobileMenu()
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-lg border border-primary-200 bg-primary-50 text-primary-500 text-left"
                  >
                    <Search className="w-5 h-5" />
                    <span>Search products...</span>
                  </button>

                  <div className="space-y-2">
                    {categories.map((category) => (
                      <MobileCategoryItem
                        key={category.name}
                        category={category}
                        activeDropdown={activeDropdown}
                        setActiveDropdown={setActiveDropdown}
                        onNavigate={closeMobileMenu}
                      />
                    ))}
                  </div>

                  <div className="pt-4 border-t border-primary-100 flex gap-3">
                    <Link
                      href="/login"
                      onClick={closeMobileMenu}
                      className="flex-1 flex items-center justify-center px-4 py-3 rounded-lg bg-primary-900 text-white font-medium hover:bg-primary-800 transition-colors"
                    >
                      <User className="w-5 h-5 mr-2" />
                      Sign In
                    </Link>

                    <Link
                      href="/register"
                      onClick={closeMobileMenu}
                      className="flex-1 flex items-center justify-center px-4 py-3 rounded-lg border border-primary-200 text-primary-900 font-medium hover:bg-primary-50 transition-colors"
                    >
                      Create Account
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </header>

      {/* Search modal */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
    </>
  )
}

// Desktop dropdown category
function DropdownCategory({
  category,
  activeDropdown,
  setActiveDropdown,
}: {
  category: Category
  activeDropdown: string | null
  setActiveDropdown: (value: string | null) => void
}) {
  const isActive = activeDropdown === category.name

  return (
    <div
      className="relative"
      onMouseEnter={() => setActiveDropdown(category.name)}
      onMouseLeave={() => setActiveDropdown(null)}
    >
      <Link
        href={category.href}
        className={cn(
          'flex items-center gap-1.5 px-3 py-2 text-sm font-medium transition-colors rounded-lg',
          isActive
            ? 'text-accent-600 bg-accent-50'
            : 'text-primary-900 hover:text-accent-600 hover:bg-primary-50'
        )}
        aria-haspopup="true"
        aria-expanded={isActive}
      >
        {category.name}

        <ChevronDown
          className={cn(
            'w-4 h-4 transition-transform',
            isActive && 'rotate-180'
          )}
        />
      </Link>

      <AnimatePresence>
        {isActive && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.15 }}
            className="absolute top-full left-0 mt-2 w-56 rounded-xl bg-white border border-primary-100 shadow-xl py-2 z-50"
            role="menu"
          >
            {category.subCategories.map((subCategory) => (
              <Link
                key={subCategory}
                href={`${category.href}/${subCategory.toLowerCase().replace(/\s+/g, '-')}`}
                className="block px-4 py-2 text-sm text-primary-900 hover:bg-primary-50 hover:text-accent-600 transition-colors"
                role="menuitem"
              >
                {subCategory}
              </Link>
            ))}

            <hr className="my-2 border-primary-100" />

            <Link
              href={category.href}
              className="block px-4 py-2 text-sm font-medium text-accent-600 hover:bg-accent-50 transition-colors"
              role="menuitem"
            >
              View All {category.name}
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// Mobile category accordion
function MobileCategoryItem({
  category,
  activeDropdown,
  setActiveDropdown,
  onNavigate,
}: {
  category: Category
  activeDropdown: string | null
  setActiveDropdown: (value: string | null) => void
  onNavigate: () => void
}) {
  const expanded = activeDropdown === category.name

  return (
    <div className="border-t border-primary-100">
      <button
        type="button"
        onClick={() =>
          setActiveDropdown(expanded ? null : category.name)
        }
        className="w-full flex items-center justify-between py-3 text-left text-sm font-medium text-primary-900"
        aria-expanded={expanded}
      >
        {category.name}

        <ChevronDown
          className={cn(
            'w-4 h-4 transition-transform',
            expanded && 'rotate-180'
          )}
        />
      </button>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="pl-4 space-y-1 pb-3 overflow-hidden"
          >
            {category.subCategories.map((subCategory) => (
              <Link
                key={subCategory}
                href={`${category.href}/${subCategory.toLowerCase().replace(/\s+/g, '-')}`}
                className="block py-2 text-sm text-primary-600 hover:text-accent-600 transition-colors"
                onClick={onNavigate}
              >
                {subCategory}
              </Link>
            ))}

            <Link
              href={category.href}
              className="block py-2 text-sm font-medium text-accent-600 hover:text-accent-700"
              onClick={onNavigate}
            >
              View All {category.name}
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

// Announcement bar
function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false)

  if (dismissed) return null

  return (
    <div className="bg-primary-900 text-white py-2 px-4">
      <div className="container mx-auto flex items-center justify-between gap-4">
        <p className="text-sm font-medium text-center flex-1">
          Complimentary shipping on orders over $500 · 30-day returns · Gift wrapping available
        </p>

        <button
          type="button"
          onClick={() => setDismissed(true)}
          className="flex-shrink-0 p-1 text-white/60 hover:text-white transition-colors"
          aria-label="Dismiss announcement"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  )
}

// Search modal
function SearchModal({
  isOpen,
  onClose,
}: {
  isOpen: boolean
  onClose: () => void
}) {
  const [query, setQuery] = useState('')
  const [results, setResults] = useState<
    Array<{
      id: string
      name: string
      slug: string
      price: number
      image: string
    }>
  >([])

  // Access document only inside an effect and only in the browser
  useEffect(() => {
    if (typeof document === 'undefined') return

    if (isOpen) {
      document.body.style.overflow = 'hidden'

      const input = document.getElementById('search-modal-input')
      input?.focus()
    } else {
      document.body.style.overflow = ''
    }

    return () => {
      if (typeof document !== 'undefined') {
        document.body.style.overflow = ''
      }
    }
  }, [isOpen])

  const handleSearch = (value: string) => {
    setQuery(value)

    if (value.trim().length >= 2) {
      // Demo search data
      // Replace this with your actual product search API when available.
      setResults([
        {
          id: '1',
          name: 'Merino Wool Sweater',
          slug: 'merino-wool-sweater',
          price: 285,
          image:
            'https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=100&h=100&fit=crop',
        },
        {
          id: '2',
          name: 'Silk Blouse',
          slug: 'silk-blouse',
          price: 395,
          image:
            'https://images.unsplash.com/photo-1598554747436-c9293d6a588f?w=100&h=100&fit=crop',
        },
        {
          id: '3',
          name: 'Leather Tote',
          slug: 'leather-tote',
          price: 895,
          image:
            'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=100&h=100&fit=crop',
        },
      ])
    } else {
      setResults([])
    }
  }

  const handleClose = () => {
    setQuery('')
    setResults([])
    onClose()
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4"
        onClick={handleClose}
        role="dialog"
        aria-modal="true"
        aria-label="Search products"
      >
        <div className="absolute inset-0 bg-black/50" />

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="relative w-full max-w-2xl bg-white rounded-2xl shadow-2xl overflow-hidden"
          onClick={(event) => event.stopPropagation()}
        >
          {/* Search input */}
          <div className="p-4 sm:p-6 border-b border-primary-100">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-primary-400" />

              <input
                id="search-modal-input"
                type="search"
                value={query}
                onChange={(event) => handleSearch(event.target.value)}
                placeholder="Search for products, categories, brands..."
                className="w-full px-4 py-3 pl-12 pr-12 text-lg bg-primary-50 border border-primary-200 rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
                autoFocus
                aria-label="Search products"
              />

              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('')
                    setResults([])
                  }}
                  className="absolute right-4 top-1/2 -translate-y-1/2 p-1 text-primary-400 hover:text-primary-600"
                  aria-label="Clear search"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
          </div>

          {/* Search results */}
          <div className="max-h-96 overflow-y-auto">
            {query.length >= 2 && results.length > 0 && (
              <div className="p-4 border-b border-primary-100">
                <h3 className="text-sm font-semibold text-primary-900 mb-3">
                  Products
                </h3>

                <div className="space-y-3">
                  {results.map((item) => (
                    <Link
                      key={item.id}
                      href={`/products/${item.slug}`}
                      onClick={handleClose}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-primary-50 transition-colors"
                    >
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-primary-100 flex-shrink-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full h-full object-cover"
                        />
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="font-medium text-primary-900 truncate">
                          {item.name}
                        </p>
                        <p className="text-sm text-accent-600 font-semibold">
                          ${item.price}
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {query.length >= 2 && results.length === 0 && (
              <div className="p-8 text-center text-primary-500">
                No products found for &quot;{query}&quot;
              </div>
            )}

            {/* Default search suggestions */}
            {!query && (
              <div className="p-6 space-y-6">
                <div>
                  <h3 className="text-sm font-semibold text-primary-900 uppercase tracking-wide mb-3">
                    Popular Searches
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {popularSearches.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => handleSearch(term)}
                        className="px-4 py-2 rounded-full bg-primary-50 text-primary-900 text-sm hover:bg-primary-100 transition-colors"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-primary-900 uppercase tracking-wide mb-3">
                    Categories
                  </h3>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                    {categories.map((category) => (
                      <Link
                        key={category.name}
                        href={category.href}
                        onClick={handleClose}
                        className="px-4 py-3 rounded-lg bg-primary-50 text-primary-900 text-sm font-medium hover:bg-primary-100 hover:text-accent-600 transition-colors text-center"
                      >
                        {category.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Keyboard shortcut */}
          <div className="p-4 border-t border-primary-100 bg-primary-50">
            <kbd className="px-2 py-1 bg-white border border-primary-200 rounded text-xs text-primary-500 font-mono">
              Ctrl + K
            </kbd>

            <span className="ml-2 text-sm text-primary-500">
              to open search
            </span>

            <button
              type="button"
              onClick={handleClose}
              className="float-right text-sm text-primary-500 hover:text-primary-900"
            >
              Close
            </button>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}
