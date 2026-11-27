import React from 'react';
import { RecommendationType } from '@/types';
import { CheckCircle2, Clock, XCircle, ShieldCheck } from 'lucide-react';

interface RecommendationBadgeProps {
  recommendation: RecommendationType;
  confidenceScore?: number;
  size?: 'sm' | 'md' | 'lg';
  showDetails?: boolean;
  reason?: string;
}

export const RecommendationBadge: React.FC<RecommendationBadgeProps> = ({
  recommendation,
  confidenceScore = 0.9,
  size = 'md',
  showDetails = false,
  reason,
}) => {
  const configs = {
    BUY: {
      bg: 'bg-emerald-50 dark:bg-emerald-950/40',
      border: 'border-emerald-200 dark:border-emerald-800',
      text: 'text-emerald-700 dark:text-emerald-400',
      badgeBg: 'bg-emerald-600',
      label: 'BUY NOW',
      icon: CheckCircle2,
      subtitle: 'Genuine Deal Verified',
    },
    WAIT: {
      bg: 'bg-amber-50 dark:bg-amber-950/40',
      border: 'border-amber-200 dark:border-amber-800',
      text: 'text-amber-700 dark:text-amber-400',
      badgeBg: 'bg-amber-500',
      label: 'WAIT',
      icon: Clock,
      subtitle: 'Price Likely to Drop',
    },
    SKIP: {
      bg: 'bg-rose-50 dark:bg-rose-950/40',
      border: 'border-rose-200 dark:border-rose-800',
      text: 'text-rose-700 dark:text-rose-400',
      badgeBg: 'bg-rose-600',
      label: 'SKIP',
      icon: XCircle,
      subtitle: 'Artificial Markdown Detected',
    },
  };

  const current = configs[recommendation] || configs.WAIT;
  const IconComponent = current.icon;

  if (size === 'sm') {
    return (
      <span
        className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold ${current.bg} ${current.border} ${current.text} border`}
      >
        <IconComponent className="w-3.5 h-3.5" />
        {current.label}
      </span>
    );
  }

  return (
    <div
      className={`rounded-xl border p-4 ${current.bg} ${current.border} transition-all duration-200`}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span
            className={`inline-flex items-center justify-center p-2 rounded-lg ${current.badgeBg} text-white shadow-sm`}
          >
            <IconComponent className="w-5 h-5" />
          </span>
          <div>
            <div className={`text-base font-black tracking-wide ${current.text}`}>
              {current.label}
            </div>
            <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
              {current.subtitle}
            </div>
          </div>
        </div>

        <div className="text-right">
          <div className="flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300">
            <ShieldCheck className="w-3.5 h-3.5 text-indigo-600" />
            <span>{Math.round(confidenceScore * 100)}% Confidence</span>
          </div>
          <span className="text-[10px] text-slate-400">Rule & Data Verified</span>
        </div>
      </div>

      {showDetails && reason && (
        <div className="mt-3 pt-3 border-t border-slate-200/60 dark:border-slate-800/60 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
          {reason}
        </div>
      )}
    </div>
  );
};
