'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Logo } from '@/components/common/Logo';
import {
  LayoutDashboard,
  Flame,
  Heart,
  Scale,
  Sparkles,
  Bell,
  PiggyBank,
  Settings,
  LogOut,
} from 'lucide-react';

const NAV_ITEMS = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Black Friday Deals', href: '/deals', icon: Flame, badge: 'LIVE' },
  { label: 'My Wishlist', href: '/wishlist', icon: Heart },
  { label: 'Price Comparison', href: '/compare', icon: Scale },
  { label: 'AI Shopping Assistant', href: '/assistant', icon: Sparkles },
  { label: 'Deal Alerts', href: '/alerts', icon: Bell },
  { label: 'My Savings', href: '/savings', icon: PiggyBank },
  { label: 'Profile & Settings', href: '/settings', icon: Settings },
];

export const DashboardSidebar: React.FC = () => {
  const pathname = usePathname();

  return (
    <aside className="w-64 border-r border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hidden lg:flex flex-col justify-between shrink-0 h-screen sticky top-0">
      <div className="p-5">
        <Logo showTagline={true} size="md" />

        <div className="mt-8 space-y-1">
          <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 px-3 mb-2">
            Shopping Intelligence
          </div>

          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-purple-50 dark:bg-purple-950/50 text-indigo-700 dark:text-indigo-400 font-bold border border-purple-200/50 dark:border-purple-800/50'
                    : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon
                    className={`w-4 h-4 ${
                      isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400'
                    }`}
                  />
                  <span>{item.label}</span>
                </div>

                {item.badge && (
                  <span className="px-1.5 py-0.5 rounded text-[9px] font-extrabold bg-purple-600 text-white">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </div>
      </div>

      {/* User profile & quick status */}
      <div className="p-4 border-t border-slate-100 dark:border-slate-800">
        <div className="p-3 rounded-xl bg-purple-50/50 dark:bg-purple-950/20 border border-purple-100 dark:border-purple-900/40 mb-3">
          <div className="flex items-center justify-between text-[11px] font-bold text-slate-700 dark:text-slate-300">
            <span>Demo Session</span>
            <span className="text-emerald-600">Active</span>
          </div>
          <div className="text-[10px] text-slate-500 mt-0.5">
            Full features accessible in Demo Mode.
          </div>
        </div>

        <Link
          href="/"
          className="flex items-center gap-2 px-3 py-2 text-xs font-semibold text-slate-500 hover:text-rose-600 transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Exit to Home</span>
        </Link>
      </div>
    </aside>
  );
};
