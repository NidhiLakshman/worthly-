'use client';

import React, { useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';
import { PiggyBank, TrendingUp, Target, CreditCard, Sparkles, AlertCircle } from 'lucide-react';

export default function SavingsPage() {
  const [budget, setBudget] = useState(25000);
  const [spent, setSpent] = useState(6900);
  const [estimatedSavings, setEstimatedSavings] = useState(8490);

  const spendingByCategory = [
    { name: 'Electronics', spent: 0, wishlist: 24990 },
    { name: 'Skincare', spent: 6900, wishlist: 6900 },
    { name: 'Fashion', spent: 0, wishlist: 1599 },
    { name: 'Accessories', spent: 0, wishlist: 44900 },
  ];

  return (
    <div className="space-y-6 sm:space-y-8">
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
          <PiggyBank className="w-6 h-6 text-emerald-600" />
          <span>Budget & Black Friday Savings Tracker</span>
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Monitor your planned shopping budget, track genuine savings against MSRP, and avoid overspending.
        </p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="text-xs font-semibold text-slate-500 mb-1">Monthly Shopping Budget</div>
          <div className="text-2xl font-black text-slate-900 dark:text-white">
            ₹{budget.toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] text-slate-400 mt-1">
            ₹{(budget - spent).toLocaleString('en-IN')} remaining
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="text-xs font-semibold text-slate-500 mb-1">Total Black Friday Spend</div>
          <div className="text-2xl font-black text-indigo-600">
            ₹{spent.toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] text-indigo-600/80 mt-1 font-semibold">
            {Math.round((spent / budget) * 100)}% of budget utilized
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
          <div className="text-xs font-semibold text-slate-500 mb-1">Proven Savings Achieved</div>
          <div className="text-2xl font-black text-emerald-600">
            ₹{estimatedSavings.toLocaleString('en-IN')}
          </div>
          <div className="text-[11px] text-emerald-700 dark:text-emerald-400 mt-1 font-semibold">
            Based on verified price drops
          </div>
        </div>
      </div>

      {/* Category Chart */}
      <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm">
        <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
          Category-wise Spend vs Wishlist Allocation
        </h3>
        <p className="text-xs text-slate-500 mb-6">
          Comparing completed purchases against planned wishlist items.
        </p>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={spendingByCategory} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" fontSize={12} stroke="#94a3b8" tickLine={false} axisLine={false} />
              <YAxis fontSize={12} stroke="#94a3b8" tickLine={false} axisLine={false} tickFormatter={(v) => `₹${v / 1000}k`} />
              <Tooltip
                content={({ active, payload }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-slate-900 text-white p-3 rounded-xl text-xs shadow-xl">
                        <div className="font-bold text-slate-300">{payload[0].payload.name}</div>
                        <div className="text-indigo-400 mt-1">Purchased: ₹{payload[0].value?.toLocaleString('en-IN')}</div>
                        <div className="text-purple-400">Wishlist: ₹{payload[1]?.value?.toLocaleString('en-IN')}</div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar dataKey="spent" name="Spent" fill="#4f46e5" radius={[6, 6, 0, 0]} />
              <Bar dataKey="wishlist" name="Wishlist" fill="#c084fc" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
