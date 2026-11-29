import { Metadata } from 'next'
import { SearchPage } from '@/components/search/SearchPage'
import { productApi } from '@/lib/api/product-api'
import { getCategoryTree } from '@/lib/data/categories'

interface SearchPageProps {
  searchParams: Promise<{ q?: string }>
}

export async function generateMetadata({ searchParams }: SearchPageProps): Promise<Metadata> {
  const { q } = await searchParams
  return {
    title: q ? `Search: ${q}` : 'Search',
    description: q ? `Search results for "${q}"` : 'Search our collection of premium products.',
  }
}

export default async function SearchPageWrapper({ searchParams }: SearchPageProps) {
  const { q } = await searchParams
  const [categories, products] = await Promise.all([
    getCategoryTree(),
    q ? productApi.searchProducts(q, 24) : Promise.resolve([]),
  ])

  return (
    <SearchPage
      query={q || ''}
      initialProducts={products}
      categories={categories}
    />
  )
}