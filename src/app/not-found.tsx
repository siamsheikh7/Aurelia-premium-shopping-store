'use client'

import Link from 'next/link'
import { Home, Search, ChevronLeft } from 'lucide-react'
import { Button } from '@/components/common/Button'

export default function NotFound() {
  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center py-16 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="mb-8">
          <span className="font-display font-bold text-9xl lg:text-[12rem] text-primary-100">404</span>
        </div>
        <h1 className="font-display font-medium tracking-tight text-primary-900 text-display-md lg:text-display-lg mb-4">
          Page Not Found
        </h1>
        <p className="text-body-lg text-primary-600 max-w-md mx-auto mb-10">
          Sorry, we couldn&apos;t find the page you&apos;re looking for. It might have been moved or doesn&apos;t exist.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button onClick={() => window.history.back()}>
            <ChevronLeft className="w-4 h-4 mr-2" />
            Go Back
          </Button>
          <Link href="/products">
            <Button variant="outline">
              <Search className="w-4 h-4 mr-2" />
              Search Products
            </Button>
          </Link>
          <Link href="/">
            <Button variant="ghost">
              <Home className="w-4 h-4 mr-2" />
              Homepage
            </Button>
          </Link>
        </div>
      </div>
    </div>
  )
}
