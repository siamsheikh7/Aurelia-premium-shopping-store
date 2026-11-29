import { Metadata } from 'next'
import { AboutPage } from '@/components/pages/AboutPage'

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Learn about AURELIA\'s story, craftsmanship, and commitment to sustainable luxury.',
}

export default function AboutPageWrapper() {
  return <AboutPage />
}