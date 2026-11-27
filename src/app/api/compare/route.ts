import { NextRequest, NextResponse } from 'next/server';
import { comparisonManager } from '@/lib/providers';
import { DEMO_PRODUCTS } from '@/data/demoData';

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get('q');
  const productId = searchParams.get('productId');

  if (productId) {
    const prod = DEMO_PRODUCTS.find((p) => p.id === productId);
    if (prod) {
      return NextResponse.json({
        product: prod,
        prices: prod.prices,
        priceHistory: prod.priceHistory,
        recommendation: prod.recommendation,
        reason: prod.recommendationReason,
      });
    }
  }

  if (q) {
    const match = DEMO_PRODUCTS.find(
      (p) =>
        p.name.toLowerCase().includes(q.toLowerCase()) ||
        p.brand.toLowerCase().includes(q.toLowerCase()) ||
        p.category.toLowerCase().includes(q.toLowerCase())
    );

    if (match) {
      return NextResponse.json({
        product: match,
        prices: match.prices,
        priceHistory: match.priceHistory,
        recommendation: match.recommendation,
        reason: match.recommendationReason,
      });
    }

    // Dynamic compare through providers
    const liveQuotes = await comparisonManager.compareAll(q);
    return NextResponse.json({
      query: q,
      prices: liveQuotes,
      isDemo: true,
    });
  }

  return NextResponse.json({
    products: DEMO_PRODUCTS,
  });
}
