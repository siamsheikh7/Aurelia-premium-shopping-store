import { NextRequest, NextResponse } from 'next/server'
import { getReviewsByProductId, getReviewStats } from '@/lib/data/reviews'

export const dynamic = 'force-dynamic'

export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams
    const productId = searchParams.get('productId')

    if (!productId) {
      return NextResponse.json(
        { error: 'Product ID is required' },
        { status: 400 }
      )
    }

    const reviews = getReviewsByProductId(productId)
    const stats = getReviewStats(productId)

    return NextResponse.json({ reviews, stats })
  } catch (error) {
    console.error('API Error:', error)
    return NextResponse.json(
      { error: 'Failed to fetch reviews' },
      { status: 500 }
    )
  }
}