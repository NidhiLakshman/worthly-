'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  LayoutDashboard,
  Flame,
  Heart,
  Scale,
  Sparkles,
  Bell,
  PiggyBank,
} from 'lucide-react';

const MOBILE_NAV_ITEMS = [
  { label: 'Dashboard', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Deals', href: '/deals', icon: Flame },
  { label: 'Wishlist', href: '/wishlist', icon: Heart },
  { label: 'Compare', href: '/compare', icon: Scale },
  { label: 'AI Advisor', href: '/assistant', icon: Sparkles },
  { label: 'Alerts', href: '/alerts', icon: Bell },
];

export const MobileBottomNav: React.FC = () => {
  const pathname = usePathname();

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border-t border-slate-200 dark:border-slate-800 px-2 py-1 flex items-center justify-around shadow-lg">
      {MOBILE_NAV_ITEMS.map((item) => {
        const isActive = pathname === item.href;
        const Icon = item.icon;

        return (
          <Link
            key={item.href}
            href={item.href}
            className={`flex flex-col items-center py-1.5 px-2 rounded-xl text-[10px] font-semibold transition-colors ${
              isActive
                ? 'text-indigo-600 dark:text-indigo-400 font-bold'
                : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            <Icon
              className={`w-5 h-5 mb-0.5 ${
                isActive ? 'text-indigo-600 dark:text-indigo-400' : 'text-slate-400'
              }`}
            />
            <span>{item.label}</span>
          </Link>
        );
      })}
    </nav>
  );
};
