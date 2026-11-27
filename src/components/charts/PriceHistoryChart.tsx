'use client';

import React, { useState } from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceLine,
} from 'recharts';
import { PriceHistoryPoint } from '@/types';
import { TrendingDown, TrendingUp, AlertCircle, Calendar } from 'lucide-react';

interface PriceHistoryChartProps {
  data: PriceHistoryPoint[];
  currentPrice: number;
  allTimeLowPrice: number;
  avgPrice: number;
  mrp: number;
}

export const PriceHistoryChart: React.FC<PriceHistoryChartProps> = ({
  data,
  currentPrice,
  allTimeLowPrice,
  avgPrice,
  mrp,
}) => {
  const [filterRange, setFilterRange] = useState<'7d' | '30d' | '90d' | 'all'>('all');

  const formattedData = data.map((d) => ({
    ...d,
    formattedDate: new Date(d.date).toLocaleDateString('en-IN', {
      month: 'short',
      day: 'numeric',
    }),
  }));

  const priceDropPercent = Math.round(((mrp - currentPrice) / mrp) * 100);
  const diffFromAvg = Math.round(((currentPrice - avgPrice) / avgPrice) * 100);

  return (
    <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100 dark:border-slate-800">
        <div>
          <div className="flex items-center gap-2">
            <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
              Price History & Trend Analysis
            </h3>
            <span className="text-xs bg-purple-100 dark:bg-purple-950 text-purple-700 dark:text-purple-300 px-2 py-0.5 rounded-full font-semibold">
              Verified Tracked
            </span>
          </div>
          <p className="text-xs text-slate-500 mt-0.5">
            Compare Black Friday pricing against historical drops and average market trends.
          </p>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-lg text-xs font-semibold">
          {(['7d', '30d', '90d', 'all'] as const).map((r) => (
            <button
              key={r}
              onClick={() => setFilterRange(r)}
              className={`px-2.5 py-1 rounded-md transition-colors ${
                filterRange === r
                  ? 'bg-white dark:bg-slate-700 text-indigo-600 dark:text-indigo-300 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800 dark:hover:text-slate-200'
              }`}
            >
              {r.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Key Metric Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 my-5">
        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/60">
          <div className="text-[11px] font-medium text-slate-500">Current BF Price</div>
          <div className="text-base sm:text-lg font-bold text-indigo-600 dark:text-indigo-400">
            ₹{currentPrice.toLocaleString('en-IN')}
          </div>
          <div className="text-[10px] text-emerald-600 flex items-center gap-0.5 mt-0.5 font-semibold">
            <TrendingDown className="w-3 h-3" />
            {priceDropPercent}% off MRP
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/60">
          <div className="text-[11px] font-medium text-slate-500">All-Time Low</div>
          <div className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100">
            ₹{allTimeLowPrice.toLocaleString('en-IN')}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">
            {currentPrice <= allTimeLowPrice ? 'Matched Record Low' : `+₹${(currentPrice - allTimeLowPrice).toLocaleString('en-IN')} vs Record`}
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/60">
          <div className="text-[11px] font-medium text-slate-500">90-Day Average</div>
          <div className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100">
            ₹{avgPrice.toLocaleString('en-IN')}
          </div>
          <div
            className={`text-[10px] font-semibold mt-0.5 flex items-center gap-0.5 ${
              diffFromAvg < 0 ? 'text-emerald-600' : 'text-amber-600'
            }`}
          >
            {diffFromAvg < 0 ? <TrendingDown className="w-3 h-3" /> : <TrendingUp className="w-3 h-3" />}
            {diffFromAvg < 0 ? `${Math.abs(diffFromAvg)}% below avg` : `${diffFromAvg}% above avg`}
          </div>
        </div>

        <div className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200/60 dark:border-slate-700/60">
          <div className="text-[11px] font-medium text-slate-500">Original MRP</div>
          <div className="text-base sm:text-lg font-bold text-slate-800 dark:text-slate-100 line-through text-slate-400">
            ₹{mrp.toLocaleString('en-IN')}
          </div>
          <div className="text-[10px] text-slate-400 mt-0.5">Listed Reference</div>
        </div>
      </div>

      {/* Recharts Visualization */}
      <div className="h-64 sm:h-72 w-full mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={formattedData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" vertical={false} />
            <XAxis
              dataKey="formattedDate"
              stroke="#94a3b8"
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke="#94a3b8"
              fontSize={11}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `₹${v >= 1000 ? `${v / 1000}k` : v}`}
              domain={['auto', 'auto']}
            />
            <Tooltip
              content={({ active, payload }) => {
                if (active && payload && payload.length) {
                  const item = payload[0].payload as PriceHistoryPoint & { formattedDate: string };
                  return (
                    <div className="bg-slate-900 text-white px-3 py-2 rounded-lg text-xs shadow-xl border border-slate-700">
                      <div className="font-semibold text-slate-300">{item.formattedDate}</div>
                      <div className="text-base font-bold text-indigo-300 mt-0.5">
                        ₹{item.price.toLocaleString('en-IN')}
                      </div>
                      {item.eventNote && (
                        <div className="text-[10px] text-purple-300 mt-1 italic">
                          {item.eventNote}
                        </div>
                      )}
                    </div>
                  );
                }
                return null;
              }}
            />
            <ReferenceLine
              y={allTimeLowPrice}
              stroke="#10b981"
              strokeDasharray="4 4"
              label={{
                value: 'All-Time Low',
                fill: '#10b981',
                fontSize: 10,
                position: 'insideBottomRight',
              }}
            />
            <ReferenceLine
              y={avgPrice}
              stroke="#6366f1"
              strokeDasharray="3 3"
              label={{
                value: 'Avg Price',
                fill: '#6366f1',
                fontSize: 10,
                position: 'insideTopRight',
              }}
            />
            <Line
              type="monotone"
              dataKey="price"
              stroke="#4f46e5"
              strokeWidth={3}
              dot={{ fill: '#4f46e5', r: 4, strokeWidth: 2, stroke: '#ffffff' }}
              activeDot={{ r: 6, fill: '#6366f1' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="mt-3 flex items-center justify-between text-[11px] text-slate-400">
        <span className="flex items-center gap-1">
          <Calendar className="w-3 h-3" /> Historical tracking updated: Today
        </span>
        <span className="flex items-center gap-1 text-slate-500 font-medium">
          <AlertCircle className="w-3 h-3 text-indigo-500" />
          Verified across authenticated store records
        </span>
      </div>
    </div>
  );
};
