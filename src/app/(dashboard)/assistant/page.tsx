'use client';

import React from 'react';
import { AIChatInterface } from '@/components/ai/AIChatInterface';
import { Sparkles, Bot, ShieldCheck, Zap } from 'lucide-react';

export default function AssistantPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-indigo-600" />
            <span>Worthly AI Shopping Assistant</span>
          </h1>
          <p className="text-xs text-slate-500 mt-1">
            Ask any shopping question: get data-driven Buy/Wait/Skip recommendations, check fake discounts, and find lowest store quotes.
          </p>
        </div>

        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800 text-xs font-semibold text-purple-700 dark:text-purple-300">
          <ShieldCheck className="w-4 h-4 text-purple-600" />
          <span>Unbiased & Non-Sponsored</span>
        </div>
      </div>

      <AIChatInterface compact={false} />
    </div>
  );
}
