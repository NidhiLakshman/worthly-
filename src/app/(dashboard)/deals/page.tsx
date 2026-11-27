'use client';

import React, { useState } from 'react';
import { DEMO_PRODUCTS } from '@/data/demoData';
import { ProductCard } from '@/components/deals/ProductCard';
import { BlackFridayCountdown } from '@/components/common/BlackFridayCountdown';
import { CategoryId } from '@/types';
import { Filter, Sparkles, Flame, Tag, ShieldCheck } from 'lucide-react';

export default function DealsPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [filterRecommendation, setFilterRecommendation] = useState<string>('ALL');
  const [sortBy, setSortBy] = useState<'discount' | 'price-asc' | 'price-desc'>('discount');

  const filtered = DEMO_PRODUCTS.filter((p) => {
    if (selectedCategory !== 'ALL' && p.category !== selectedCategory) return false;
    if (filterRecommendation !== 'ALL' && p.recommendation !== filterRecommendation) return false;
    return true;
  }).sort((a, b) => {
    if (sortBy === 'discount') return b.bfDiscountPercent - a.bfDiscountPercent;
    if (sortBy === 'price-asc') return a.currentLowestPrice - b.currentLowestPrice;
    return b.currentLowestPrice - a.currentLowestPrice;
  });

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Black Friday Countdown */}
      <BlackFridayCountdown />

      {/* Header & Filter Controls */}
      <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
              <Flame className="w-6 h-6 text-purple-600" />
              <span>Explore Verified Black Friday Deals</span>
            </h1>
            <p className="text-xs text-slate-500 mt-1">
              Curated, verified Black Friday discounts screened for fake markdown markups.
            </p>
          </div>

          <div className="flex items-center gap-2 text-xs">
            <span className="text-slate-400 font-semibold">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 font-semibold text-slate-800 dark:text-slate-200"
            >
              <option value="discount">Highest Discount %</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>
        </div>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-slate-100 dark:border-slate-800 text-xs">
          <div className="flex items-center gap-1 text-slate-400 font-semibold mr-2">
            <Filter className="w-3.5 h-3.5" />
            <span>Category:</span>
          </div>

          {[
            { label: 'All Deals', val: 'ALL' },
            { label: 'Electronics', val: 'electronics' },
            { label: 'Beauty & Skincare', val: 'beauty-skincare' },
            { label: 'Fashion', val: 'fashion' },
            { label: 'Accessories', val: 'accessories' },
            { label: 'Home & Living', val: 'home-living' },
          ].map((cat) => (
            <button
              key={cat.val}
              onClick={() => setSelectedCategory(cat.val)}
              className={`px-3 py-1.5 rounded-xl font-semibold transition-colors ${
                selectedCategory === cat.val
                  ? 'bg-purple-600 text-white font-bold'
                  : 'bg-slate-50 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100'
              }`}
            >
              {cat.label}
            </button>
          ))}

          <div className="h-4 w-[1px] bg-slate-200 dark:bg-slate-700 mx-2 hidden md:block" />

          {/* Recommendation Filter */}
          <div className="flex items-center gap-1.5">
            <span className="text-slate-400 font-semibold text-xs">Verdict:</span>
            {['ALL', 'BUY', 'WAIT', 'SKIP'].map((rec) => (
              <button
                key={rec}
                onClick={() => setFilterRecommendation(rec)}
                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                  filterRecommendation === rec
                    ? 'bg-indigo-600 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {rec}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Deals Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((prod) => (
          <ProductCard key={prod.id} product={prod} />
        ))}
      </div>
    </div>
  );
}
