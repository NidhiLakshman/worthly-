import React from 'react';
import { StorePriceQuote } from '@/types';
import { ExternalLink, CheckCircle2, ShieldCheck, Tag, CreditCard } from 'lucide-react';

interface MultiStoreComparisonTableProps {
  quotes: StorePriceQuote[];
  productName: string;
}

export const MultiStoreComparisonTable: React.FC<MultiStoreComparisonTableProps> = ({
  quotes,
  productName,
}) => {
  const sortedQuotes = [...quotes].sort((a, b) => a.finalPayablePrice - b.finalPayablePrice);
  const bestQuote = sortedQuotes[0];

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
        <div>
          <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <span>Multi-Store Black Friday Price Comparison</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 font-semibold">
              Final Payable Calculated
            </span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Comparing actual checkout costs including delivery fees, verified coupons, and bank card rebates.
          </p>
        </div>

        {bestQuote && (
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 text-xs">
            <ShieldCheck className="w-4 h-4 text-purple-600 dark:text-purple-400" />
            <span className="text-slate-600 dark:text-slate-300">
              Lowest Deal: <strong className="text-indigo-600 font-bold">{bestQuote.storeName}</strong> (₹{bestQuote.finalPayablePrice.toLocaleString('en-IN')})
            </span>
          </div>
        )}
      </div>

      {/* Desktop / Tablet Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-slate-200 dark:border-slate-800 text-slate-500 font-semibold">
              <th className="pb-3 pl-2">Store</th>
              <th className="pb-3">Listed Price</th>
              <th className="pb-3">Delivery</th>
              <th className="pb-3">Coupons & Bank Offers</th>
              <th className="pb-3">Final Payable</th>
              <th className="pb-3 text-right pr-2">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {sortedQuotes.map((q, idx) => {
              const isBest = q.isLowestPrice || idx === 0;
              return (
                <tr
                  key={q.storeId}
                  className={`transition-colors ${
                    isBest
                      ? 'bg-purple-50/50 dark:bg-purple-950/20 font-medium'
                      : 'hover:bg-slate-50 dark:hover:bg-slate-800/40'
                  }`}
                >
                  <td className="py-4 pl-2">
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900 dark:text-white">
                        {q.storeName}
                      </span>
                      {isBest && (
                        <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-bold">
                          <CheckCircle2 className="w-3 h-3" /> BEST DEAL
                        </span>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-400 block mt-0.5">
                      Checked {q.lastCheckedAt}
                    </span>
                  </td>

                  <td className="py-4 text-slate-700 dark:text-slate-300">
                    ₹{q.displayPrice.toLocaleString('en-IN')}
                  </td>

                  <td className="py-4 text-slate-600 dark:text-slate-400">
                    {q.deliveryCharge === 0 ? (
                      <span className="text-emerald-600 font-medium">FREE</span>
                    ) : (
                      `+₹${q.deliveryCharge}`
                    )}
                  </td>

                  <td className="py-4">
                    <div className="space-y-1">
                      {q.couponCode && q.couponDiscount > 0 ? (
                        <span className="inline-flex items-center gap-1 text-[11px] bg-indigo-50 dark:bg-indigo-950/50 text-indigo-700 dark:text-indigo-300 px-2 py-0.5 rounded font-mono font-medium">
                          <Tag className="w-3 h-3" /> {q.couponCode} (-₹{q.couponDiscount})
                        </span>
                      ) : null}
                      {q.bankOfferText ? (
                        <span className="block text-[11px] text-slate-500 flex items-center gap-1">
                          <CreditCard className="w-3 h-3 text-purple-600" /> {q.bankOfferText}
                        </span>
                      ) : null}
                      {!q.couponCode && !q.bankOfferText && (
                        <span className="text-slate-400 text-xs">—</span>
                      )}
                    </div>
                  </td>

                  <td className="py-4">
                    <div className="text-base font-extrabold text-slate-900 dark:text-white">
                      ₹{q.finalPayablePrice.toLocaleString('en-IN')}
                    </div>
                    {isBest && sortedQuotes.length > 1 && (
                      <span className="text-[10px] text-emerald-600 font-semibold block">
                        Save ₹{(sortedQuotes[1].finalPayablePrice - q.finalPayablePrice).toLocaleString('en-IN')} vs next store
                      </span>
                    )}
                  </td>

                  <td className="py-4 text-right pr-2">
                    <a
                      href={q.productUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-bold transition-all shadow-sm ${
                        isBest
                          ? 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-500/20'
                          : 'bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200'
                      }`}
                    >
                      <span>Buy Store</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Mobile Card Layout */}
      <div className="md:hidden space-y-3">
        {sortedQuotes.map((q, idx) => {
          const isBest = q.isLowestPrice || idx === 0;
          return (
            <div
              key={q.storeId}
              className={`p-4 rounded-xl border ${
                isBest
                  ? 'border-indigo-300 dark:border-indigo-800 bg-purple-50/40 dark:bg-purple-950/20'
                  : 'border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-slate-900 dark:text-white">{q.storeName}</span>
                  {isBest && (
                    <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[9px] font-bold">
                      BEST DEAL
                    </span>
                  )}
                </div>
                <div className="text-right">
                  <div className="text-lg font-extrabold text-slate-900 dark:text-white">
                    ₹{q.finalPayablePrice.toLocaleString('en-IN')}
                  </div>
                </div>
              </div>

              <div className="text-xs text-slate-500 space-y-1 mb-3">
                <div className="flex justify-between">
                  <span>Listed price:</span>
                  <span>₹{q.displayPrice.toLocaleString('en-IN')}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery:</span>
                  <span>{q.deliveryCharge === 0 ? 'FREE' : `+₹${q.deliveryCharge}`}</span>
                </div>
                {q.couponDiscount > 0 && (
                  <div className="flex justify-between text-indigo-600 font-medium">
                    <span>Coupon ({q.couponCode}):</span>
                    <span>-₹{q.couponDiscount}</span>
                  </div>
                )}
                {q.bankOfferText && (
                  <div className="text-[11px] text-purple-600 dark:text-purple-300 pt-1">
                    {q.bankOfferText}
                  </div>
                )}
              </div>

              <a
                href={q.productUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-1.5 py-2 rounded-lg bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-700 transition-colors"
              >
                <span>View on {q.storeName}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          );
        })}
      </div>
    </div>
  );
};
