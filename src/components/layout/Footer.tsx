'use client'

import Link from 'next/link'
import { Facebook, Instagram, Twitter, Youtube, ArrowRight, Check } from 'lucide-react'

const footerLinks = {
  shop: [
    { name: 'New Arrivals', href: '/products?sort=newest' },
    { name: 'Best Sellers', href: '/products?sort=popularity' },
    { name: 'Women', href: '/categories/women' },
    { name: 'Men', href: '/categories/men' },
    { name: 'Shoes', href: '/categories/shoes' },
    { name: 'Accessories', href: '/categories/accessories' },
    { name: 'Sport', href: '/categories/sport' },
    { name: 'Home', href: '/categories/home' },
    { name: 'Sale', href: '/products?sale=true' },
    { name: 'Gift Cards', href: '/gift-cards' },
  ],
  help: [
    { name: 'Contact Us', href: '/contact' },
    { name: 'FAQs', href: '/faq' },
    { name: 'Shipping & Delivery', href: '/shipping' },
    { name: 'Returns & Exchanges', href: '/returns' },
    { name: 'Size Guide', href: '/size-guide' },
    { name: 'Track Order', href: '/orders/track' },
    { name: 'Payment Methods', href: '/payment-methods' },
    { name: 'International Shipping', href: '/international' },
  ],
  company: [
    { name: 'About AURELIA', href: '/about' },
    { name: 'Our Story', href: '/about#story' },
    { name: 'Sustainability', href: '/sustainability' },
    { name: 'Craftsmanship', href: '/craftsmanship' },
    { name: 'Careers', href: '/careers' },
    { name: 'Press', href: '/press' },
    { name: 'Corporate Sales', href: '/corporate' },
    { name: 'Investor Relations', href: '/investors' },
  ],
  legal: [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'Cookie Policy', href: '/cookies' },
    { name: 'Accessibility', href: '/accessibility' },
    { name: 'Modern Slavery Statement', href: '/modern-slavery' },
  ],
}

const socialLinks = [
  { name: 'Instagram', icon: Instagram, href: 'https://instagram.com' },
  { name: 'Facebook', icon: Facebook, href: 'https://facebook.com' },
  { name: 'Twitter', icon: Twitter, href: 'https://twitter.com' },
  { name: 'YouTube', icon: Youtube, href: 'https://youtube.com' },
]

const paymentMethods = [
  { name: 'Visa', icon: <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="currentColor" d="M21.51 1.32L21.32 1.5 14.23 7.54V2.94a.83.83 0 0 0-1.66 0v9.67a.83.83 0 0 0 1.66 0V10.61l6.83 6.11.19.17a.83.83 0 0 0 1.19-.24l.72-1.41a.83.83 0 0 0-.24-1.19l-.17-.19-6.83-6.11V5.58a.83.83 0 0 0-1.66 0v9.67a.83.83 0 0 0 1.66 0V9.85l7.52-6.73.19-.17a.83.83 0 0 0-.25-1.18l-1.41-.72a.83.83 0 0 0-1.18.25zm-1.19 8.59-5.48 4.9-5.48-4.9V3.92l5.48-4.9 5.48 4.9v5.99z"/></svg> },
  { name: 'Mastercard', icon: <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="currentColor" d="M21.51 1.32L21.32 1.5 14.23 7.54V2.94a.83.83 0 0 0-1.66 0v9.67a.83.83 0 0 0 1.66 0V10.61l6.83 6.11.19.17a.83.83 0 0 0 1.19-.24l.72-1.41a.83.83 0 0 0-.24-1.19l-.17-.19-6.83-6.11V5.58a.83.83 0 0 0-1.66 0v9.67a.83.83 0 0 0 1.66 0V9.85l7.52-6.73.19-.17a.83.83 0 0 0-.25-1.18l-1.41-.72a.83.83 0 0 0-1.18.25zm-1.19 8.59-5.48 4.9-5.48-4.9V3.92l5.48-4.9 5.48 4.9v5.99z"/></svg> },
  { name: 'American Express', icon: <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="currentColor" d="M21.51 1.32L21.32 1.5 14.23 7.54V2.94a.83.83 0 0 0-1.66 0v9.67a.83.83 0 0 0 1.66 0V10.61l6.83 6.11.19.17a.83.83 0 0 0 1.19-.24l.72-1.41a.83.83 0 0 0-.24-1.19l-.17-.19-6.83-6.11V5.58a.83.83 0 0 0-1.66 0v9.67a.83.83 0 0 0 1.66 0V9.85l7.52-6.73.19-.17a.83.83 0 0 0-.25-1.18l-1.41-.72a.83.83 0 0 0-1.18.25zm-1.19 8.59-5.48 4.9-5.48-4.9V3.92l5.48-4.9 5.48 4.9v5.99z"/></svg> },
  { name: 'PayPal', icon: <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="currentColor" d="M21.51 1.32L21.32 1.5 14.23 7.54V2.94a.83.83 0 0 0-1.66 0v9.67a.83.83 0 0 0 1.66 0V10.61l6.83 6.11.19.17a.83.83 0 0 0 1.19-.24l.72-1.41a.83.83 0 0 0-.24-1.19l-.17-.19-6.83-6.11V5.58a.83.83 0 0 0-1.66 0v9.67a.83.83 0 0 0 1.66 0V9.85l7.52-6.73.19-.17a.83.83 0 0 0-.25-1.18l-1.41-.72a.83.83 0 0 0-1.18.25zm-1.19 8.59-5.48 4.9-5.48-4.9V3.92l5.48-4.9 5.48 4.9v5.99z"/></svg> },
  { name: 'Apple Pay', icon: <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="currentColor" d="M21.51 1.32L21.32 1.5 14.23 7.54V2.94a.83.83 0 0 0-1.66 0v9.67a.83.83 0 0 0 1.66 0V10.61l6.83 6.11.19.17a.83.83 0 0 0 1.19-.24l.72-1.41a.83.83 0 0 0-.24-1.19l-.17-.19-6.83-6.11V5.58a.83.83 0 0 0-1.66 0v9.67a.83.83 0 0 0 1.66 0V9.85l7.52-6.73.19-.17a.83.83 0 0 0-.25-1.18l-1.41-.72a.83.83 0 0 0-1.18.25zm-1.19 8.59-5.48 4.9-5.48-4.9V3.92l5.48-4.9 5.48 4.9v5.99z"/></svg> },
]

const certifications = [
  { name: 'SSL Secured', icon: <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="currentColor" d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/></svg> },
  { name: 'Secure Payment', icon: <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="currentColor" d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 10.99h7c-.53 4.12-3.28 7.79-7 8.94V12H5V6.3l7-3.11v8.8z"/></svg> },
  { name: 'Free Returns', icon: <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="currentColor" d="M21.51 1.32L21.32 1.5 14.23 7.54V2.94a.83.83 0 0 0-1.66 0v9.67a.83.83 0 0 0 1.66 0V10.61l6.83 6.11.19.17a.83.83 0 0 0 1.19-.24l.72-1.41a.83.83 0 0 0-.24-1.19l-.17-.19-6.83-6.11V5.58a.83.83 0 0 0-1.66 0v9.67a.83.83 0 0 0 1.66 0V9.85l7.52-6.73.19-.17a.83.83 0 0 0-.25-1.18l-1.41-.72a.83.83 0 0 0-1.18.25zm-1.19 8.59-5.48 4.9-5.48-4.9V3.92l5.48-4.9 5.48 4.9v5.99z"/></svg> },
  { name: 'Global Shipping', icon: <svg className="w-5 h-5" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/></svg> },
]

export function Footer() {
  return (
    <footer className="bg-primary-950 text-primary-100" role="contentinfo">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12 mb-16">
          <div className="lg:col-span-2">
            <Link href="/" className="block mb-6" aria-label="AURELIA Home">
              <span className="text-2xl lg:text-3xl font-display font-medium tracking-tight text-white">AURELIA</span>
            </Link>
            <p className="text-primary-400 max-w-sm mb-8 leading-relaxed">
              Curated luxury for the modern wardrobe. Exceptional materials, timeless design, and masterful craftsmanship.
            </p>
            <div className="flex gap-4">
              {socialLinks.map(social => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg bg-primary-900 text-primary-400 hover:text-white hover:bg-primary-800 transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          <nav aria-label="Shop">
            <h3 className="font-medium text-white mb-4">Shop</h3>
            <ul className="space-y-3">
              {footerLinks.shop.map(link => (
                <li key={link.name}>
                  <Link href={link.href} className="text-primary-400 hover:text-white transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Help">
            <h3 className="font-medium text-white mb-4">Help</h3>
            <ul className="space-y-3">
              {footerLinks.help.map(link => (
                <li key={link.name}>
                  <Link href={link.href} className="text-primary-400 hover:text-white transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <h3 className="font-medium text-white mb-4">Company</h3>
            <ul className="space-y-3">
              {footerLinks.company.map(link => (
                <li key={link.name}>
                  <Link href={link.href} className="text-primary-400 hover:text-white transition-colors text-sm">
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="border-t border-primary-800 pt-12">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
            <div>
              <h3 className="font-medium text-white mb-4">Newsletter</h3>
              <p className="text-primary-400 text-sm mb-4 max-w-sm">
                Subscribe to receive exclusive access to new collections, private sales, and style inspiration.
              </p>
              <NewsletterForm />
            </div>

            <div>
              <h3 className="font-medium text-white mb-4">Payment Methods</h3>
              <div className="flex flex-wrap gap-3">
                {paymentMethods.map(method => (
                  <span key={method.name} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary-900 text-primary-300 text-xs">
                    {method.icon}
                    {method.name}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <h3 className="font-medium text-white mb-4">Certifications</h3>
              <div className="flex flex-wrap gap-3">
                {certifications.map(cert => (
                  <span key={cert.name} className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-primary-900 text-primary-300 text-xs">
                    {cert.icon}
                    {cert.name}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-primary-800 pt-8">
            <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
              <p className="text-primary-500 text-sm">
                &copy; {new Date().getFullYear()} AURELIA. All rights reserved.
              </p>
              <div className="flex flex-wrap items-center justify-center lg:justify-end gap-6 text-sm text-primary-500">
                {footerLinks.legal.map(link => (
                  <Link key={link.name} href={link.href} className="hover:text-white transition-colors">
                    {link.name}
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

function NewsletterForm() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    await new Promise(r => setTimeout(r, 1000))
    setStatus('success')
    setEmail('')
    setTimeout(() => setStatus('idle'), 3000)
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2 max-w-sm" aria-label="Newsletter signup">
      <label htmlFor="footer-email" className="sr-only">Email address</label>
      <input
        id="footer-email"
        type="email"
        value={email}
        onChange={e => setEmail(e.target.value)}
        placeholder="Enter your email"
        className="flex-1 px-4 py-3 rounded-lg bg-primary-900 border border-primary-800 text-white placeholder:text-primary-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent-500"
        required
        disabled={status === 'loading' || status === 'success'}
      />
      <button
        type="submit"
        disabled={status === 'loading' || status === 'success' || !email}
        className="px-6 py-3 rounded-lg bg-accent-500 text-white font-medium hover:bg-accent-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
        aria-label="Subscribe"
      >
        {status === 'loading' ? (
          <svg className="animate-spin w-5 h-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/></svg>
        ) : status === 'success' ? (
          <Check className="w-5 h-5" />
        ) : (
          <ArrowRight className="w-5 h-5" />
        )}
      </button>
    </form>
  )
}

import { useState } from 'react'