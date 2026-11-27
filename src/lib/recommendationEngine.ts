import { RecommendationType, StorePriceQuote } from '@/types';

export interface RecommendationResult {
  decision: RecommendationType;
  confidenceScore: number;
  reason: string;
  bestStore: string;
  bestPrice: number;
  historicalDeltaPercent: number; // vs average
  allTimeLowDeltaPercent: number; // vs all-time low
  isFakeDiscount: boolean;
}

export function computeRecommendation(params: {
  mrp: number;
  prices: StorePriceQuote[];
  allTimeLowPrice: number;
  avgPrice: number;
  recentPriceSpikeDetected?: boolean;
}): RecommendationResult {
  const { mrp, prices, allTimeLowPrice, avgPrice, recentPriceSpikeDetected } = params;

  if (!prices || prices.length === 0) {
    return {
      decision: 'SKIP',
      confidenceScore: 0.5,
      reason: 'No verified store prices available for this item currently.',
      bestStore: 'Unknown',
      bestPrice: 0,
      historicalDeltaPercent: 0,
      allTimeLowDeltaPercent: 0,
      isFakeDiscount: false,
    };
  }

  // Find the lowest final payable price
  const sortedQuotes = [...prices].sort((a, b) => a.finalPayablePrice - b.finalPayablePrice);
  const bestQuote = sortedQuotes[0];
  const lowestPrice = bestQuote.finalPayablePrice;

  const historicalDeltaPercent = Math.round(((lowestPrice - avgPrice) / avgPrice) * 100);
  const allTimeLowDeltaPercent = Math.round(((lowestPrice - allTimeLowPrice) / allTimeLowPrice) * 100);

  // Check for artificially inflated MRP / fake discounts
  const claimedDiscount = ((mrp - lowestPrice) / mrp) * 100;
  const isFakeDiscount = (claimedDiscount > 60 && avgPrice < lowestPrice * 1.2 && mrp > avgPrice * 2.5) || !!recentPriceSpikeDetected;

  if (isFakeDiscount) {
    return {
      decision: 'SKIP',
      confidenceScore: 0.95,
      reason: `Mismatched value alert: The claimed ${Math.round(claimedDiscount)}% discount appears artificial. Current price of ₹${lowestPrice.toLocaleString('en-IN')} is not lower than the product's regular historical average (₹${avgPrice.toLocaleString('en-IN')}).`,
      bestStore: bestQuote.storeName,
      bestPrice: lowestPrice,
      historicalDeltaPercent,
      allTimeLowDeltaPercent,
      isFakeDiscount: true,
    };
  }

  // BUY Decision conditions:
  // 1. Within 8% of all-time low OR at least 15% lower than 90-day average
  if (allTimeLowDeltaPercent <= 8 || historicalDeltaPercent <= -15) {
    return {
      decision: 'BUY',
      confidenceScore: 0.92,
      reason: `Genuine Black Friday deal: ₹${lowestPrice.toLocaleString('en-IN')} on ${bestQuote.storeName} is within ${allTimeLowDeltaPercent <= 0 ? '0%' : allTimeLowDeltaPercent + '%'} of the all-time low (₹${allTimeLowPrice.toLocaleString('en-IN')}) and ${Math.abs(historicalDeltaPercent)}% below typical average.`,
      bestStore: bestQuote.storeName,
      bestPrice: lowestPrice,
      historicalDeltaPercent,
      allTimeLowDeltaPercent,
      isFakeDiscount: false,
    };
  }

  // WAIT Decision conditions:
  // Price is moderate, but noticeably higher than previous drops or expected flash bank promos
  if (allTimeLowDeltaPercent > 12) {
    return {
      decision: 'WAIT',
      confidenceScore: 0.85,
      reason: `Current price of ₹${lowestPrice.toLocaleString('en-IN')} is ${allTimeLowDeltaPercent}% above its proven recorded low of ₹${allTimeLowPrice.toLocaleString('en-IN')}. Consider holding out for upcoming flash or cyber-weekend deals.`,
      bestStore: bestQuote.storeName,
      bestPrice: lowestPrice,
      historicalDeltaPercent,
      allTimeLowDeltaPercent,
      isFakeDiscount: false,
    };
  }

  // Default to Wait with medium confidence
  return {
    decision: 'WAIT',
    confidenceScore: 0.78,
    reason: `Fair price at ₹${lowestPrice.toLocaleString('en-IN')}, but not an exceptional discount compared to historical pricing benchmarks.`,
    bestStore: bestQuote.storeName,
    bestPrice: lowestPrice,
    historicalDeltaPercent,
    allTimeLowDeltaPercent,
    isFakeDiscount: false,
  };
}
