'use client';

import React from 'react';
import Link from 'next/link';
import { BlackFridayCountdown } from '@/components/common/BlackFridayCountdown';
import { ProductCard } from '@/components/deals/ProductCard';
import { RecommendationBadge } from '@/components/common/RecommendationBadge';
import { DEMO_PRODUCTS, DEMO_WISHLIST, DEMO_ALERTS } from '@/data/demoData';
import {
  Heart,
  TrendingDown,
  Flame,
  Target,
  Bell,
  Sparkles,
  ArrowRight,
  ShieldCheck,
  PiggyBank,
} from 'lucide-react';

export default function DashboardPage() {
  const targetMetItems = DEMO_WISHLIST.filter((w) => w.isTargetMet);
  const activeAlerts = DEMO_ALERTS.filter((a) => !a.isRead);

  return (
    <div className="space-y-6 sm:space-y-8">
      {/* Black Friday Countdown Component */}
      <BlackFridayCountdown />

      {/* Key Metric Overview Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <div className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold">Tracked Products</span>
            <Heart className="w-4 h-4 text-purple-600" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            {DEMO_WISHLIST.length}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">Across 4 major stores</div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold">Estimated Savings</span>
            <PiggyBank className="w-4 h-4 text-emerald-600" />
          </div>
          <div className="text-2xl font-black text-emerald-600">
            ₹8,490
          </div>
          <div className="text-[11px] text-emerald-700 dark:text-emerald-400 mt-1 font-medium">
            26% average reduction
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold">Target Price Reached</span>
            <Target className="w-4 h-4 text-indigo-600" />
          </div>
          <div className="text-2xl font-black text-indigo-600">
            {targetMetItems.length}
          </div>
          <div className="text-[11px] text-indigo-700 dark:text-indigo-400 mt-1 font-medium">
            Ready to purchase
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-4 sm:p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="flex items-center justify-between text-slate-500 mb-2">
            <span className="text-xs font-semibold">Active Deal Alerts</span>
            <Bell className="w-4 h-4 text-amber-500" />
          </div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            {activeAlerts.length}
          </div>
          <div className="text-[11px] text-amber-600 mt-1 font-medium">
            Instant price drop triggers
          </div>
        </div>
      </div>

      {/* Target Met Immediate Alerts */}
      {targetMetItems.length > 0 && (
        <div className="p-4 sm:p-5 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-teal-500/10 to-indigo-500/10 border border-emerald-300 dark:border-emerald-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center font-bold shrink-0">
              🎯
            </div>
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                Target Reached: {targetMetItems[0].name}
              </h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-0.5">
                Current price on {targetMetItems[0].storeName} has hit ₹{targetMetItems[0].currentPrice.toLocaleString('en-IN')} (Your target: ₹{targetMetItems[0].targetPrice.toLocaleString('en-IN')}).
              </p>
            </div>
          </div>

          <Link
            href="/wishlist"
            className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition-colors shadow-sm text-center shrink-0"
          >
            Review & Buy
          </Link>
        </div>
      )}

      {/* Wishlist Quick Summary & Recent Alerts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left 2 Cols: Recommended Deals & Tracked Items */}
        <div className="lg:col-span-2 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                Black Friday Recommended Deals
              </h3>
              <p className="text-xs text-slate-500">
                AI verified genuine price cuts near 365-day all-time lows.
              </p>
            </div>

            <Link
              href="/deals"
              className="text-xs font-bold text-indigo-600 hover:text-indigo-700 flex items-center gap-1"
            >
              <span>Explore all</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {DEMO_PRODUCTS.slice(0, 2).map((prod) => (
              <ProductCard key={prod.id} product={prod} />
            ))}
          </div>
        </div>

        {/* Right Col: Live Deal Alerts Activity */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 shadow-sm space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              <Bell className="w-4 h-4 text-purple-600" />
              <span>Recent Deal Alerts</span>
            </h3>
            <Link href="/alerts" className="text-xs text-indigo-600 font-semibold">
              View all
            </Link>
          </div>

          <div className="space-y-3">
            {DEMO_ALERTS.map((alert) => (
              <div
                key={alert.id}
                className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/40 border border-slate-200/60 dark:border-slate-700/60 text-xs"
              >
                <div className="font-bold text-slate-800 dark:text-slate-200">{alert.title}</div>
                <div className="text-slate-500 mt-1 leading-relaxed">{alert.message}</div>
                <div className="text-[10px] text-slate-400 mt-2">{alert.createdAt}</div>
              </div>
            ))}
          </div>

          <Link
            href="/assistant"
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl bg-purple-50 dark:bg-purple-950 text-indigo-700 dark:text-indigo-300 text-xs font-bold hover:bg-purple-100 transition-colors"
          >
            <Sparkles className="w-4 h-4 text-indigo-600" />
            <span>Ask Worthly AI for Advice</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
