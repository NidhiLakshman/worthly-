'use client';

import React, { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { DEMO_PRODUCTS } from '@/data/demoData';
import { Product } from '@/types';
import { MultiStoreComparisonTable } from '@/components/comparison/MultiStoreComparisonTable';
import { PriceHistoryChart } from '@/components/charts/PriceHistoryChart';
import { RecommendationBadge } from '@/components/common/RecommendationBadge';
import { AIChatInterface } from '@/components/ai/AIChatInterface';
import { Search, Scale, Sparkles, AlertCircle } from 'lucide-react';

function CompareContent() {
  const searchParams = useSearchParams();
  const initialQuery = searchParams.get('q') || '';

  const [selectedProduct, setSelectedProduct] = useState<Product>(DEMO_PRODUCTS[0]);
  const [searchTerm, setSearchTerm] = useState(initialQuery);

  useEffect(() => {
    if (initialQuery) {
      const match = DEMO_PRODUCTS.find(
        (p) =>
          p.name.toLowerCase().includes(initialQuery.toLowerCase()) ||
          p.brand.toLowerCase().includes(initialQuery.toLowerCase())
      );
      if (match) setSelectedProduct(match);
    }
  }, [initialQuery]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchTerm.trim()) return;
    const match = DEMO_PRODUCTS.find(
      (p) =>
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.brand.toLowerCase().includes(searchTerm.toLowerCase())
    );
    if (match) {
      setSelectedProduct(match);
    }
  };

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Search & Selector Bar */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Scale className="w-6 h-6 text-indigo-600" />
              <span>Multi-Store Black Friday Price Comparison</span>
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Comparing identical variants across Amazon, Flipkart, Myntra, Nykaa & Croma with verified delivery fees & coupons.
            </p>
          </div>

          <form onSubmit={handleSearch} className="flex items-center gap-2 max-w-md w-full">
            <div className="flex items-center gap-2 px-3 py-2 bg-slate-100 dark:bg-slate-800 rounded-xl flex-1 border border-slate-200 dark:border-slate-700">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search Sony, Apple Watch, Levi's..."
                className="bg-transparent text-xs text-slate-900 dark:text-white focus:outline-none w-full"
              />
            </div>
            <button
              type="submit"
              className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold shrink-0 transition-colors"
            >
              Compare
            </button>
          </form>
        </div>

        {/* Quick Product Tabs */}
        <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center gap-2 overflow-x-auto text-xs font-semibold">
          <span className="text-slate-400 whitespace-nowrap text-[11px]">Compare sample:</span>
          {DEMO_PRODUCTS.map((prod) => (
            <button
              key={prod.id}
              onClick={() => setSelectedProduct(prod)}
              className={`px-3 py-1 rounded-lg whitespace-nowrap transition-colors ${
                selectedProduct.id === prod.id
                  ? 'bg-indigo-600 text-white font-bold'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100'
              }`}
            >
              {prod.name.split(' ')[0]} {prod.name.split(' ')[1]}
            </button>
          ))}
        </div>
      </div>

      {/* Product Highlight Banner */}
      <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-5 sm:p-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-4">
          <div className="w-20 h-20 rounded-xl overflow-hidden bg-slate-100 shrink-0">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={selectedProduct.imageUrl}
              alt={selectedProduct.name}
              className="w-full h-full object-cover"
            />
          </div>
          <div>
            <span className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider">
              {selectedProduct.brand} • {selectedProduct.category}
            </span>
            <h2 className="text-lg font-black text-slate-900 dark:text-white mt-0.5">
              {selectedProduct.name}
            </h2>
            <p className="text-xs text-slate-500 mt-1 max-w-xl">
              {selectedProduct.description}
            </p>
          </div>
        </div>

        <div className="w-full md:w-auto shrink-0 min-w-[280px]">
          <RecommendationBadge
            recommendation={selectedProduct.recommendation}
            confidenceScore={selectedProduct.confidenceScore}
            reason={selectedProduct.recommendationReason}
            showDetails={true}
          />
        </div>
      </div>

      {/* Multi-Store Comparison Table */}
      <MultiStoreComparisonTable
        quotes={selectedProduct.prices}
        productName={selectedProduct.name}
      />

      {/* Historical Analytics Chart */}
      <PriceHistoryChart
        data={selectedProduct.priceHistory}
        currentPrice={selectedProduct.currentLowestPrice}
        allTimeLowPrice={selectedProduct.allTimeLowPrice}
        avgPrice={selectedProduct.avgPrice}
        mrp={selectedProduct.mrp}
      />

      {/* AI Assistant Embedded for Product */}
      <div>
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-purple-600" />
          <span>Ask Worthly AI About This Product</span>
        </h3>
        <AIChatInterface product={selectedProduct} compact={true} />
      </div>
    </div>
  );
}

export default function ComparePage() {
  return (
    <Suspense fallback={<div className="p-8 text-center text-xs text-slate-400">Loading comparison intelligence...</div>}>
      <CompareContent />
    </Suspense>
  );
}

