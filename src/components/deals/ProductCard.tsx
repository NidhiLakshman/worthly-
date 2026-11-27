import React from 'react';
import Link from 'next/link';
import { Product } from '@/types';
import { RecommendationBadge } from '@/components/common/RecommendationBadge';
import { ExternalLink, TrendingDown, Tag, Heart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToWishlist?: (product: Product) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToWishlist,
}) => {
  const lowestStore = product.prices.find((p) => p.isLowestPrice) || product.prices[0];
  const discountPercent = Math.round(((product.mrp - product.currentLowestPrice) / product.mrp) * 100);

  return (
    <div className="group bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-4 shadow-sm hover:shadow-md transition-all duration-200 flex flex-col justify-between relative overflow-hidden">
      {/* Demo indicator banner */}
      {product.isDemo && (
        <span className="absolute top-2 left-2 z-10 px-2 py-0.5 rounded text-[9px] font-bold bg-slate-900/80 text-white backdrop-blur-sm">
          DEMO DATA
        </span>
      )}

      {/* Top badges */}
      <div className="relative w-full h-48 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 mb-4 flex items-center justify-center">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        <div className="absolute top-2 right-2 flex flex-col gap-1 items-end">
          <RecommendationBadge recommendation={product.recommendation} size="sm" />
          {product.isBlackFridayDeal && (
            <span className="px-2 py-0.5 rounded-full text-[10px] font-black bg-purple-600 text-white shadow-sm flex items-center gap-0.5">
              <Tag className="w-2.5 h-2.5" /> BF SALE
            </span>
          )}
        </div>
      </div>

      {/* Product Content */}
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <div className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
            {product.brand}
          </div>
          <h4 className="text-sm font-bold text-slate-900 dark:text-white line-clamp-2 mt-0.5 group-hover:text-indigo-600 transition-colors">
            <Link href={`/deals/${product.id}`}>{product.name}</Link>
          </h4>
        </div>

        {/* Pricing Info */}
        <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-800/80">
          <div className="flex items-baseline justify-between">
            <div>
              <div className="text-lg font-black text-slate-900 dark:text-white">
                ₹{product.currentLowestPrice.toLocaleString('en-IN')}
              </div>
              <div className="text-xs text-slate-400 line-through">
                MRP ₹{product.mrp.toLocaleString('en-IN')}
              </div>
            </div>

            <div className="text-right">
              <span className="text-xs font-bold text-emerald-600 bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-md inline-flex items-center gap-0.5">
                <TrendingDown className="w-3 h-3" /> {discountPercent}% OFF
              </span>
              <div className="text-[10px] text-slate-400 mt-0.5">
                Lowest on {lowestStore?.storeName || 'Verified Store'}
              </div>
            </div>
          </div>

          {/* Action Row */}
          <div className="mt-4 flex items-center gap-2">
            <Link
              href={`/deals/${product.id}`}
              className="flex-1 text-center py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-indigo-600 dark:hover:bg-indigo-700 text-white text-xs font-bold transition-colors shadow-sm"
            >
              Analyze Deal
            </Link>

            {onAddToWishlist && (
              <button
                onClick={() => onAddToWishlist(product)}
                aria-label="Add to wishlist"
                className="p-2 rounded-xl border border-slate-200 dark:border-slate-700 hover:bg-purple-50 dark:hover:bg-purple-950/30 text-slate-600 hover:text-indigo-600 transition-colors"
              >
                <Heart className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
