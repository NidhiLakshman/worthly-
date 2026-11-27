import React, { Suspense } from 'react';
import { DashboardSidebar } from '@/components/layout/DashboardSidebar';
import { MobileBottomNav } from '@/components/layout/MobileBottomNav';
import { Logo } from '@/components/common/Logo';
import Link from 'next/link';
import { Bell, User } from 'lucide-react';

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-slate-50/60 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex font-sans">
      {/* Desktop / Laptop Sidebar */}
      <Suspense fallback={<aside className="w-64 border-r border-slate-200 bg-white hidden lg:block" />}>
        <DashboardSidebar />
      </Suspense>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0 pb-16 lg:pb-0">
        {/* Top Header */}
        <header className="h-16 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 lg:px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <div className="lg:hidden">
              <Logo showTagline={false} size="sm" />
            </div>
            <div className="hidden sm:block text-xs font-semibold text-slate-500">
              Black Friday Intelligence Dashboard
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              href="/alerts"
              className="p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors relative"
              aria-label="Deal Alerts"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-indigo-600" />
            </Link>

            <Link
              href="/settings"
              className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-xl bg-purple-50 dark:bg-purple-950/40 border border-purple-200/50 dark:border-purple-800/50 text-xs font-bold text-slate-800 dark:text-slate-200"
            >
              <div className="w-6 h-6 rounded-lg bg-indigo-600 text-white flex items-center justify-center text-[10px]">
                <User className="w-3.5 h-3.5" />
              </div>
              <span className="hidden sm:inline">Guest Shopper</span>
            </Link>
          </div>
        </header>

        {/* Child Pages */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {children}
        </main>
      </div>

      {/* Mobile Bottom Navigation */}
      <Suspense fallback={null}>
        <MobileBottomNav />
      </Suspense>
    </div>
  );
}
