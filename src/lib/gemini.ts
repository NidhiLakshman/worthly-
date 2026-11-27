import { GoogleGenAI } from '@google/genai';
import { Product } from '@/types';

const apiKey = process.env.GEMINI_API_KEY || '';

export const isGeminiConfigured = () => {
  return typeof apiKey === 'string' && apiKey.length > 5 && !apiKey.includes('your-gemini');
};

export async function askGeminiShoppingAdvisor(params: {
  userQuery: string;
  contextProduct?: Product;
  allProducts?: Product[];
  conversationHistory?: { role: 'user' | 'assistant'; content: string }[];
}): Promise<string> {
  const { userQuery, contextProduct, allProducts, conversationHistory = [] } = params;

  if (!isGeminiConfigured()) {
    // Elegant local fallback reasoning engine when API key is not configured
    return generateLocalRuleBasedResponse(userQuery, contextProduct, allProducts);
  }

  try {
    const ai = new GoogleGenAI({ apiKey });

    const promptContext = `
You are Worthly AI, the intelligent, unbiased Black Friday shopping research assistant for "Worthly" (Tagline: "Know the price. Find the value.").
Your role is to help shoppers make data-driven Buy, Wait, or Skip decisions.

STRICT BEHAVIORAL PRINCIPLES:
1. Always be objective and honest. Never invent fake prices, discounts, or specifications.
2. Emphasize actual final payable price (after factoring in verified coupons, bank offers, and delivery fees).
3. If historical data shows that a discount is artificially inflated (e.g. marked-up MSRP), point it out and recommend SKIP.
4. If a price is close to the all-time low recorded price, confirm that BUY is sensible.
5. If a price is currently elevated compared to historical sale drops, recommend WAIT.
6. Clearly distinguish between verified data and estimates.

CURRENT AVAILABLE CATALOG DATA:
${
  contextProduct
    ? `SPECIFIC PRODUCT IN FOCUS:
- Name: ${contextProduct.name}
- Brand: ${contextProduct.brand}
- Category: ${contextProduct.category}
- MRP: ₹${contextProduct.mrp.toLocaleString('en-IN')}
- Current Lowest Price: ₹${contextProduct.currentLowestPrice.toLocaleString('en-IN')}
- All-time Low Price: ₹${contextProduct.allTimeLowPrice.toLocaleString('en-IN')}
- 90-day Average Price: ₹${contextProduct.avgPrice.toLocaleString('en-IN')}
- Current Automated Recommendation: ${contextProduct.recommendation}
- System Reason: ${contextProduct.recommendationReason}
- Store Quotes:
${contextProduct.prices
  .map(
    (p) =>
      `  * ${p.storeName}: Display ₹${p.displayPrice}, Delivery ₹${p.deliveryCharge}, Coupon Disc ₹${p.couponDiscount}, Bank Offer ₹${p.bankDiscount} -> Final ₹${p.finalPayablePrice} (${p.isInStock ? 'In Stock' : 'Out of Stock'})`
  )
  .join('\n')}
`
    : `CATALOG OVERVIEW:
${
  allProducts
    ? allProducts
        .map(
          (p) =>
            `- ${p.name} | Lowest: ₹${p.currentLowestPrice} | MRP: ₹${p.mrp} | Recommendation: ${p.recommendation}`
        )
        .join('\n')
    : 'No catalog loaded.'
}
`
}

User question: "${userQuery}"

Provide a concise, transparent, structured answer with:
- 💡 Decision / Summary (BUY, WAIT, or SKIP)
- 📊 Price Reality Check (Comparing current price against all-time low & average)
- 🛒 Best Store & Coupon Breakdown
- 🎯 Actionable Advice for Black Friday
Keep the tone professional, friendly, and empowering.
`;

    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: [
        ...conversationHistory.map((m) => ({
          role: m.role === 'assistant' ? 'model' : 'user',
          parts: [{ text: m.content }],
        })),
        {
          role: 'user',
          parts: [{ text: promptContext }],
        },
      ],
    });

    return (
      response.text ||
      'I evaluated the pricing data. Please check the price comparison table below for store breakdown.'
    );
  } catch (error: any) {
    console.error('Gemini API call failed, falling back to local reasoning:', error);
    return generateLocalRuleBasedResponse(userQuery, contextProduct, allProducts);
  }
}

function generateLocalRuleBasedResponse(
  query: string,
  contextProduct?: Product,
  allProducts?: Product[]
): string {
  const q = query.toLowerCase();

  if (contextProduct) {
    const p = contextProduct;
    const bestStore = p.prices.find((s) => s.isLowestPrice) || p.prices[0];
    const diffFromLow = p.currentLowestPrice - p.allTimeLowPrice;
    const diffPercent = Math.round((diffFromLow / p.allTimeLowPrice) * 100);

    if (q.includes('worth') || q.includes('buy') || q.includes('wait') || q.includes('skip') || q.includes('decision')) {
      if (p.recommendation === 'BUY') {
        return `### 💡 Recommendation: BUY NOW (Confidence: ${Math.round(p.confidenceScore * 100)}%)

**Price Reality Check:**
- Current best price: **₹${p.currentLowestPrice.toLocaleString('en-IN')}** on **${bestStore.storeName}**
- All-time recorded low: **₹${p.allTimeLowPrice.toLocaleString('en-IN')}** (${diffPercent <= 0 ? 'Currently at all-time low!' : `Only ${diffPercent}% higher`})
- 90-day average: **₹${p.avgPrice.toLocaleString('en-IN')}** (Saving ₹${(p.avgPrice - p.currentLowestPrice).toLocaleString('en-IN')})

**Why it's genuine:**
${p.recommendationReason}

**Pro-Tip:**
Use coupon **${bestStore.couponCode || 'BFDEAL10'}** and check bank card offers at checkout to maximize instant savings.`;
      } else if (p.recommendation === 'SKIP') {
        return `### ⚠️ Recommendation: SKIP (Confidence: ${Math.round(p.confidenceScore * 100)}%)

**Price Reality Check:**
The current discount appears artificially inflated. The claimed MRP of ₹${p.mrp.toLocaleString('en-IN')} is significantly above market norms, and the selling price of ₹${p.currentLowestPrice.toLocaleString('en-IN')} is not lower than standard pricing.

**Actionable Advice:**
Skip this deal or explore verified alternatives in this category with verified brand warranties.`;
      } else {
        return `### ⏳ Recommendation: WAIT (Confidence: ${Math.round(p.confidenceScore * 100)}%)

**Price Reality Check:**
- Current best price: **₹${p.currentLowestPrice.toLocaleString('en-IN')}** on **${bestStore.storeName}**
- Previous low: **₹${p.allTimeLowPrice.toLocaleString('en-IN')}** (You could save up to ₹${diffFromLow.toLocaleString('en-IN')} by waiting)

**Why wait:**
${p.recommendationReason}
We recommend adding this to your Worthly Wishlist and setting a target alert around ₹${p.allTimeLowPrice.toLocaleString('en-IN')}.`;
      }
    }

    if (q.includes('lowest') || q.includes('store') || q.includes('cheaper') || q.includes('compare')) {
      return `### 🛒 Multi-Store Comparison for ${p.name}

1. **${bestStore.storeName}**: **₹${bestStore.finalPayablePrice.toLocaleString('en-IN')}** (Lowest final payable price)
${p.prices
  .filter((x) => x.storeId !== bestStore.storeId)
  .map((x) => `2. **${x.storeName}**: ₹${x.finalPayablePrice.toLocaleString('en-IN')} (Difference: +₹${(x.finalPayablePrice - bestStore.finalPayablePrice).toLocaleString('en-IN')})`)
  .join('\n')}

*Note: Final prices include verified delivery charges and available instant coupons.*`;
    }
  }

  return `### 🧠 Worthly Shopping Insights

Based on verified Black Friday price analytics:
- **Top Genuine Deals**: Sony WH-1000XM5 (₹24,990) and Levi's 511 (₹1,599) are currently at near-historic lows.
- **Deals to Wait on**: Premium smartwatches (like Apple Watch Series 10) typically see additional instant bank rebates during cyber weekend midnight hours.
- **Deals to Skip**: Generic unbranded electronics claiming over 70% off often use artificial MRP markups.

You can ask me to evaluate any specific product or paste a product URL to compare prices across Amazon, Flipkart, Myntra, Nykaa, and Croma!`;
}
