import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ProductDetailPage } from '@/components/products/ProductDetailPage'
import { productApi } from '@/lib/api/product-api'
import { getCategoryTree } from '@/lib/data/categories'

interface ProductDetailPageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: ProductDetailPageProps): Promise<Metadata> {
  const { slug } = await params
  const product = await productApi.getProductBySlug(slug)

  if (!product) {
    return { title: 'Product Not Found' }
  }

  return {
    title: product.name,
    description: product.shortDescription || product.description.slice(0, 160),
    openGraph: {
      title: product.name,
      description: product.shortDescription || product.description.slice(0, 160),
      images: product.images.map(img => img.url),
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: product.name,
      description: product.shortDescription || product.description.slice(0, 160),
      images: product.images.map(img => img.url),
    },
  }
}

export default async function ProductDetailPageWrapper({ params }: ProductDetailPageProps) {
  const { slug } = await params
  const [product, categories] = await Promise.all([
    productApi.getProductBySlug(slug),
    getCategoryTree(),
  ])

  if (!product) {
    notFound()
  }

  const relatedProducts = await productApi.getRelatedProducts(product.id, product.category, 4)

  return (
    <ProductDetailPage
      product={product}
      relatedProducts={relatedProducts}
      categories={categories}
    />
  )
}