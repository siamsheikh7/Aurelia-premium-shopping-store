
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
      {/* Announcement Bar stays in normal document flow */}
      <AnnouncementBar />

      {/* Sticky Navigation */}
      <header
        className={cn(
          'sticky top-0 z-40 w-full transition-all duration-300',
          isScrolled
            ? 'bg-white/95 shadow-sm backdrop-blur-md'
            : 'bg-white shadow-sm'
        )}
      >
        <nav className="relative" aria-label="Main navigation">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex h-16 items-center justify-between gap-3 sm:gap-4 lg:h-[76px]">

              {/* Logo and Mobile Menu */}
              <div className="flex min-w-0 flex-1 items-center gap-3 lg:flex-none">
                <button
                  type="button"
                  onClick={handleMobileMenuToggle}
                  className="rounded-lg p-2 text-primary-900 transition-colors hover:bg-primary-100 lg:hidden"
                  aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                  aria-expanded={isMobileMenuOpen}
                >
                  {isMobileMenuOpen ? (
                    <X className="h-6 w-6" />
                  ) : (
                    <Menu className="h-6 w-6" />
                  )}
                </button>

                <Link
                  href="/"
                  className="flex shrink-0 items-center gap-2 lg:ml-1"
                  aria-label="AURELIA Home"
                >
                  <span className="font-display text-xl font-medium tracking-tight text-primary-900 sm:text-2xl lg:text-[28px]">
                    AURELIA
                  </span>
                </Link>
              </div>

              {/* Desktop Navigation */}
              <div className="hidden min-w-0 flex-1 justify-center lg:flex">
                <div className="flex items-center gap-2 xl:gap-5">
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

              {/* Header Actions */}
              <div className="flex flex-1 items-center justify-end gap-1.5 sm:gap-2 lg:flex-none lg:gap-3 xl:gap-4">

                {/* Search */}
                <button
                  type="button"
                  onClick={() => setSearchOpen(true)}
                  className="flex items-center gap-2 rounded-lg bg-primary-50 px-3 py-2 text-primary-500 transition-colors hover:bg-primary-100 lg:px-4 lg:py-2.5"
                  aria-label="Search"
                  aria-expanded={searchOpen}
                >
                  <Search className="h-5 w-5" />
                  <span className="hidden text-sm font-medium sm:inline">
                    Search
                  </span>
                </button>

                {/* Wishlist */}
                <Link
                  href="/wishlist"
                  className="relative rounded-lg p-2 text-primary-600 transition-colors hover:bg-primary-50 hover:text-primary-900 lg:p-2.5"
                  aria-label={`Wishlist ${wishlistCount > 0 ? `(${wishlistCount})` : ''}`}
                >
                  <Heart className="h-5 w-5 lg:h-6 lg:w-6" />

                  {wishlistCount > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-accent-500 px-1 text-xs font-semibold text-white">
                      {wishlistCount > 9 ? '9+' : wishlistCount}
                    </span>
                  )}
                </Link>

                {/* Cart */}
                <Link
                  href="/cart"
                  className="relative rounded-lg p-2 text-primary-600 transition-colors hover:bg-primary-50 hover:text-primary-900 lg:p-2.5"
                  aria-label={`Cart ${itemCount > 0 ? `(${itemCount})` : ''}`}
                >
                  <ShoppingBag className="h-5 w-5 lg:h-6 lg:w-6" />

                  {itemCount > 0 && (
                    <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-primary-900 px-1 text-xs font-semibold text-white">
                      {itemCount > 9 ? '9+' : itemCount}
                    </span>
                  )}
                </Link>

                {/* Desktop Account */}
                <Link
                  href="/login"
                  className="hidden items-center gap-2 rounded-lg px-4 py-2 text-primary-900 transition-colors hover:bg-primary-50 lg:flex"
                  aria-label="Account"
                >
                  <User className="h-5 w-5" />
                  <span className="text-sm font-medium">Account</span>
                </Link>

                {/* Mobile Account */}
                <Link
                  href="/login"
                  className="rounded-lg p-2 text-primary-600 transition-colors hover:bg-primary-50 lg:hidden"
                  aria-label="Account"
                >
                  <User className="h-5 w-5" />
                </Link>
              </div>
            </div>
          </div>

          {/* Mobile Navigation */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.25 }}
                className="overflow-hidden border-t border-primary-100 bg-white lg:hidden"
              >
                <div className="container mx-auto space-y-6 px-4 py-6">

                  <button
                    type="button"
                    onClick={() => {
                      setSearchOpen(true)
                      closeMobileMenu()
                    }}
                    className="flex w-full items-center gap-3 rounded-lg border border-primary-200 bg-primary-50 px-4 py-3 text-left text-primary-500"
                  >
                    <Search className="h-5 w-5" />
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

                  <div className="flex gap-3 border-t border-primary-100 pt-4">
                    <Link
                      href="/login"
                      onClick={closeMobileMenu}
                      className="flex flex-1 items-center justify-center rounded-lg bg-primary-900 px-4 py-3 font-medium text-white transition-colors hover:bg-primary-800"
                    >
                      <User className="mr-2 h-5 w-5" />
                      Sign In
                    </Link>

                    <Link
                      href="/register"
                      onClick={closeMobileMenu}
                      className="flex flex-1 items-center justify-center rounded-lg border border-primary-200 px-4 py-3 font-medium text-primary-900 transition-colors hover:bg-primary-50"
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

      {/* Search Modal */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
      />
    </>
  )
}

/* Desktop Dropdown Category */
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
          'flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
          isActive
            ? 'bg-accent-50 text-accent-600'
            : 'text-primary-900 hover:bg-primary-50 hover:text-accent-600'
        )}
        aria-haspopup="true"
        aria-expanded={isActive}
      >
        {category.name}

        <ChevronDown
          className={cn(
            'h-4 w-4 transition-transform',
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
            className="absolute left-0 top-full z-50 mt-2 w-56 rounded-xl border border-primary-100 bg-white py-2 shadow-xl"
            role="menu"
          >
            {category.subCategories.map((subCategory) => (
              <Link
                key={subCategory}
                href={`${category.href}/${subCategory.toLowerCase().replace(/\s+/g, '-')}`}
                className="block px-4 py-2 text-sm text-primary-900 transition-colors hover:bg-primary-50 hover:text-accent-600"
                role="menuitem"
              >
                {subCategory}
              </Link>
            ))}

            <hr className="my-2 border-primary-100" />

            <Link
              href={category.href}
              className="block px-4 py-2 text-sm font-medium text-accent-600 transition-colors hover:bg-accent-50"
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

/* Mobile Category Accordion */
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
        className="flex w-full items-center justify-between py-3 text-left text-sm font-medium text-primary-900"
        aria-expanded={expanded}
      >
        {category.name}

        <ChevronDown
          className={cn(
            'h-4 w-4 transition-transform',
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
            className="overflow-hidden pb-3 pl-4"
          >
            <div className="space-y-1">
              {category.subCategories.map((subCategory) => (
                <Link
                  key={subCategory}
                  href={`${category.href}/${subCategory.toLowerCase().replace(/\s+/g, '-')}`}
                  className="block py-2 text-sm text-primary-600 transition-colors hover:text-accent-600"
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
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

/* Announcement Bar */
function AnnouncementBar() {
  const [dismissed, setDismissed] = useState(false)

  if (dismissed) return null

  return (
    <div className="relative flex min-h-12 items-center justify-center bg-primary-950 px-12 py-2 text-white sm:min-h-14">
      <p className="text-center text-xs font-medium leading-relaxed sm:text-sm">
        Complimentary shipping on orders over $500
        <span aria-hidden="true"> · </span>
        30-day returns
        <span aria-hidden="true"> · </span>
        Gift wrapping available
      </p>

      <button
        type="button"
        onClick={() => setDismissed(true)}
        className="absolute right-3 top-1/2 flex -translate-y-1/2 items-center justify-center rounded-full p-2 text-white/65 transition-colors hover:bg-white/10 hover:text-white sm:right-5"
        aria-label="Dismiss announcement"
      >
        <X className="h-4 w-4" />
      </button>
    </div>
  )
}

/* Search Modal */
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

  useEffect(() => {
    if (!isOpen) return

    document.body.style.overflow = 'hidden'

    const input = document.getElementById('search-modal-input')
    input?.focus()

    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const handleSearch = (value: string) => {
    setQuery(value)

    if (value.trim().length >= 2) {
      // Demo data: replace with your product search API when ready.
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
        className="fixed inset-0 z-[100] flex items-start justify-center overflow-y-auto px-4 pb-8 pt-20"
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
          className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl"
          onClick={(event) => event.stopPropagation()}
        >
          {/* Search Input */}
          <div className="border-b border-primary-100 p-4 sm:p-6">
            <div className="relative">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-primary-400" />

              <input
                id="search-modal-input"
                type="search"
                value={query}
                onChange={(event) => handleSearch(event.target.value)}
                placeholder="Search for products, categories, brands..."
                className="w-full rounded-xl border border-primary-200 bg-primary-50 px-4 py-3 pl-12 pr-12 text-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500"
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
                  <X className="h-5 w-5" />
                </button>
              )}
            </div>
          </div>

          {/* Search Results */}
          <div className="max-h-96 overflow-y-auto">
            {query.length >= 2 && results.length > 0 && (
              <div className="border-b border-primary-100 p-4">
                <h3 className="mb-3 text-sm font-semibold text-primary-900">
                  Products
                </h3>

                <div className="space-y-3">
                  {results.map((item) => (
                    <Link
                      key={item.id}
                      href={`/products/${item.slug}`}
                      onClick={handleClose}
                      className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-primary-50"
                    >
                      <div className="h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-primary-100">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-full w-full object-cover"
                        />
                      </div>

                      <div className="min-w-0 flex-1">
                        <p className="truncate font-medium text-primary-900">
                          {item.name}
                        </p>
                        <p className="text-sm font-semibold text-accent-600">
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

            {/* Popular Searches */}
            {!query && (
              <div className="space-y-6 p-6">
                <div>
                  <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-primary-900">
                    Popular Searches
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {popularSearches.map((term) => (
                      <button
                        key={term}
                        type="button"
                        onClick={() => handleSearch(term)}
                        className="rounded-full bg-primary-50 px-4 py-2 text-sm text-primary-900 transition-colors hover:bg-primary-100"
                      >
                        {term}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Search Categories */}
                <div>
                  <h3 className="mb-3 text-sm font-semibold uppercase tracking-wide text-primary-900">
                    Categories
                  </h3>

                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {categories.map((category) => (
                      <Link
                        key={category.name}
                        href={category.href}
                        onClick={handleClose}
                        className="rounded-lg bg-primary-50 px-4 py-3 text-center text-sm font-medium text-primary-900 transition-colors hover:bg-primary-100 hover:text-accent-600"
                      >
                        {category.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Keyboard Shortcut */}
          <div className="border-t border-primary-100 bg-primary-50 p-4">
            <kbd className="rounded border border-primary-200 bg-white px-2 py-1 font-mono text-xs text-primary-500">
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
