import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CategoryPage } from '@/components/categories/CategoryPage'
import { getCategoryBySlug, getCategoryTree } from '@/lib/data/categories'
import { productApi } from '@/lib/api/product-api'

interface CategoryPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params
  const category = getCategoryBySlug(slug)

  if (!category) {
    return { title: 'Category Not Found' }
  }

  return {
    title: category.name,
    description: category.description || `Browse our ${category.name.toLowerCase()} collection.`,
  }
}

export default async function CategoryPageWrapper({ params }: CategoryPageProps) {
  const { slug } = await params
  const [category, categories] = await Promise.all([
    getCategoryBySlug(slug),
    getCategoryTree(),
  ])

  if (!category) {
    notFound()
  }

  const products = await productApi.getProducts({
    categories: [category.slug, ...(category.children?.map(c => c.slug) || [])],
    limit: 24,
    page: 1,
  })

  return (
    <CategoryPage
      category={category}
      products={products.products}
      totalProducts={products.total}
      categories={categories}
    />
  )
}