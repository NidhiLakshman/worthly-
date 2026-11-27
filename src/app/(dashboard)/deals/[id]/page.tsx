'use client';

import React, { Suspense } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { DEMO_PRODUCTS } from '@/data/demoData';
import { MultiStoreComparisonTable } from '@/components/comparison/MultiStoreComparisonTable';
import { PriceHistoryChart } from '@/components/charts/PriceHistoryChart';
import { RecommendationBadge } from '@/components/common/RecommendationBadge';
import { AIChatInterface } from '@/components/ai/AIChatInterface';
import { ArrowLeft, ExternalLink, ShieldCheck, Tag, Heart } from 'lucide-react';

function ProductDetailContent() {
  const params = useParams();
  const id = params?.id as string;

  const product = DEMO_PRODUCTS.find((p) => p.id === id) || DEMO_PRODUCTS[0];
  const lowestStore = product.prices.find((p) => p.isLowestPrice) || product.prices[0];

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Back Link */}
      <Link
        href="/deals"
        className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-indigo-600 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Black Friday Deals</span>
      </Link>

      {/* Main Product Showcase Card */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-6 shadow-sm grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="relative w-full h-80 rounded-2xl overflow-hidden bg-slate-100 dark:bg-slate-800 flex items-center justify-center">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={product.imageUrl}
            alt={product.name}
            className="w-full h-full object-cover"
          />
          {product.isDemo && (
            <span className="absolute top-3 left-3 px-2 py-0.5 rounded text-[10px] font-bold bg-slate-900/80 text-white">
              DEMO DATA
            </span>
          )}
        </div>

        <div className="space-y-4">
          <div>
            <div className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
              {product.brand} • {product.category}
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1 leading-snug">
              {product.name}
            </h1>
            <p className="text-xs text-slate-500 mt-2 leading-relaxed">
              {product.description}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-700/60 flex items-baseline justify-between">
            <div>
              <div className="text-[11px] text-slate-400">Current Lowest Final Price</div>
              <div className="text-2xl font-black text-slate-900 dark:text-white">
                ₹{product.currentLowestPrice.toLocaleString('en-IN')}
              </div>
              <div className="text-xs text-slate-400 line-through">
                Listed MRP ₹{product.mrp.toLocaleString('en-IN')}
              </div>
            </div>

            <div className="text-right">
              <span className="px-2.5 py-1 rounded-lg text-xs font-black bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300">
                {product.bfDiscountPercent}% OFF
              </span>
              <div className="text-[10px] text-slate-400 mt-1">
                Verified on {lowestStore.storeName}
              </div>
            </div>
          </div>

          <RecommendationBadge
            recommendation={product.recommendation}
            confidenceScore={product.confidenceScore}
            reason={product.recommendationReason}
            showDetails={true}
          />

          <div className="flex items-center gap-3 pt-2">
            <a
              href={lowestStore.productUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold text-center flex items-center justify-center gap-2 transition-all shadow-md shadow-indigo-500/20"
            >
              <span>Buy on {lowestStore.storeName}</span>
              <ExternalLink className="w-4 h-4" />
            </a>

            <Link
              href="/wishlist"
              className="p-3 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-200"
              aria-label="Add to Wishlist"
            >
              <Heart className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* Multi-Store Comparison */}
      <MultiStoreComparisonTable quotes={product.prices} productName={product.name} />

      {/* Price History Visualization */}
      <PriceHistoryChart
        data={product.priceHistory}
        currentPrice={product.currentLowestPrice}
        allTimeLowPrice={product.allTimeLowPrice}
        avgPrice={product.avgPrice}
        mrp={product.mrp}
      />

      {/* Interactive AI Shopping Advisor for this Product */}
      <AIChatInterface product={product} />
    </div>
  );
}

export default function ProductDetailPage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-xs text-slate-400">Loading deal analysis...</div>}>
      <ProductDetailContent />
    </Suspense>
  );
}
