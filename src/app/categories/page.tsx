import { Metadata } from 'next'
import { CategoriesPage } from '@/components/categories/CategoriesPage'
import { getCategoryTree } from '@/lib/data/categories'

export const metadata: Metadata = {
  title: 'All Categories',
  description: 'Browse all product categories.',
}

export default async function CategoriesPageWrapper() {
  const categories = getCategoryTree()
  return <CategoriesPage categories={categories} />
}