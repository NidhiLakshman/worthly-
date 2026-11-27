import { NextRequest, NextResponse } from 'next/server';
import { askGeminiShoppingAdvisor } from '@/lib/gemini';
import { DEMO_PRODUCTS } from '@/data/demoData';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { query, productId, conversationHistory } = body;

    if (!query || typeof query !== 'string') {
      return NextResponse.json({ error: 'Query is required.' }, { status: 400 });
    }

    const contextProduct = productId
      ? DEMO_PRODUCTS.find((p) => p.id === productId)
      : undefined;

    const answer = await askGeminiShoppingAdvisor({
      userQuery: query,
      contextProduct,
      allProducts: DEMO_PRODUCTS,
      conversationHistory,
    });

    return NextResponse.json({
      answer,
      contextProduct: contextProduct ? { id: contextProduct.id, name: contextProduct.name } : null,
      timestamp: new Date().toISOString(),
    });
  } catch (error: any) {
    console.error('AI chat endpoint error:', error);
    return NextResponse.json(
      { error: 'Failed to process AI shopping advisory.' },
      { status: 500 }
    );
  }
}
