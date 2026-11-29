import type { Metadata, Viewport } from 'next'
import { Inter, Playfair_Display } from 'next/font/google'
import './globals.css'
import { ClientProviders } from '@/components/providers/ClientProviders'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const playfair = Playfair_Display({
  subsets: ['latin'],
  variable: '--font-playfair',
  display: 'swap',
})

export const metadata: Metadata = {
  title: {
    default: 'AURELIA | Curated Luxury for the Modern Wardrobe',
    template: '%s | AURELIA',
  },
  description: 'Discover exceptional materials, timeless design, and masterful craftsmanship. Shop premium womenswear, menswear, shoes, accessories, and home essentials.',
  keywords: ['luxury fashion', 'premium clothing', 'cashmere', 'merino wool', 'silk', 'leather goods', 'designer accessories'],
  authors: [{ name: 'AURELIA' }],
  creator: 'AURELIA',
  publisher: 'AURELIA',
  robots: 'index, follow',
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://aurelia.com',
    siteName: 'AURELIA',
    title: 'AURELIA | Curated Luxury for the Modern Wardrobe',
    description: 'Discover exceptional materials, timeless design, and masterful craftsmanship.',
    images: [
      {
        url: '/og-image.jpg',
        width: 1200,
        height: 630,
        alt: 'AURELIA - Curated Luxury',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AURELIA | Curated Luxury',
    description: 'Discover exceptional materials, timeless design, and masterful craftsmanship.',
    images: ['/og-image.jpg'],
  },
  verification: {
    google: 'google-site-verification-code',
  },
}

export const viewport: Viewport = {
  themeColor: '#18181b',
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable} antialiased`}>
      <head>
        <link rel="preconnect" href="https://images.unsplash.com" />
        <link rel="dns-prefetch" href="https://images.unsplash.com" />
      </head>
      <body className="bg-white text-primary-900 min-h-screen flex flex-col">
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  )
}