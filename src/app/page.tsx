'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { LandingNavbar } from '@/components/layout/LandingNavbar';
import { BlackFridayCountdown } from '@/components/common/BlackFridayCountdown';
import { ProductCard } from '@/components/deals/ProductCard';
import { DEMO_PRODUCTS, DEMO_COUPONS } from '@/data/demoData';
import {
  Search,
  Sparkles,
  ArrowRight,
  TrendingDown,
  ShieldCheck,
  Zap,
  BarChart3,
  Bot,
  CheckCircle2,
  HelpCircle,
  ShoppingBag,
  ExternalLink,
} from 'lucide-react';

export default function HomePage() {
  const router = useRouter();
  const [searchUrl, setSearchUrl] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchUrl.trim()) {
      router.push(`/compare?q=${encodeURIComponent(searchUrl.trim())}`);
    } else {
      router.push('/deals');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50/60 dark:bg-slate-950 text-slate-900 dark:text-slate-100 flex flex-col font-sans">
      <LandingNavbar />

      <main className="flex-1">
        {/* HERO SECTION */}
        <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28 bg-gradient-to-b from-white via-purple-50/30 to-slate-50/60 dark:from-slate-900 dark:via-slate-900/60 dark:to-slate-950 border-b border-slate-100 dark:border-slate-800">
          {/* Subtle background glow rings */}
          <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-gradient-to-tr from-purple-400/20 to-indigo-400/20 blur-3xl pointer-events-none rounded-full" />

          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
            {/* Top Tagline Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-100 dark:bg-purple-950/60 border border-purple-200 dark:border-purple-800 text-purple-900 dark:text-purple-200 text-xs font-bold shadow-sm mb-6">
              <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
              <span>Know the price. Find the value.</span>
            </div>

            {/* Main Heading */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 dark:text-white max-w-4xl mx-auto leading-[1.15]">
              Shop Smarter. <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-700 via-indigo-600 to-violet-500">Save More.</span>
            </h1>

            {/* Subtitle */}
            <p className="mt-5 text-base sm:text-lg lg:text-xl text-slate-600 dark:text-slate-300 max-w-2xl mx-auto leading-relaxed">
              Your personal AI shopping assistant for finding genuine Black Friday deals, comparing true checkout prices across top stores, and making smarter buying decisions.
            </p>

            {/* Product URL Search Bar */}
            <div className="mt-8 sm:mt-10 max-w-2xl mx-auto">
              <form onSubmit={handleSearch} className="flex flex-col sm:flex-row items-center gap-2 p-2 bg-white dark:bg-slate-900 rounded-2xl shadow-xl shadow-purple-900/5 border border-slate-200/80 dark:border-slate-800">
                <div className="flex items-center gap-2.5 flex-1 w-full px-3">
                  <Search className="w-5 h-5 text-slate-400 shrink-0" />
                  <input
                    type="text"
                    value={searchUrl}
                    onChange={(e) => setSearchUrl(e.target.value)}
                    placeholder="Paste product URL (Amazon, Flipkart, Myntra) or type product name..."
                    className="w-full bg-transparent text-xs sm:text-sm text-slate-900 dark:text-white focus:outline-none placeholder-slate-400 py-2"
                  />
                </div>
                <div className="flex items-center gap-2 w-full sm:w-auto">
                  <button
                    type="submit"
                    className="w-full sm:w-auto px-5 py-3 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs sm:text-sm transition-all shadow-md shadow-indigo-500/20 flex items-center justify-center gap-1.5 shrink-0"
                  >
                    <span>Analyze Deal</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </form>

              <div className="mt-3 flex items-center justify-center gap-3 text-[11px] text-slate-500">
                <span>Try:</span>
                {['Sony WH-1000XM5', 'Estée Lauder Serum', 'Apple Watch 10'].map((hint) => (
                  <button
                    key={hint}
                    onClick={() => router.push(`/compare?q=${encodeURIComponent(hint)}`)}
                    className="underline hover:text-indigo-600 transition-colors"
                  >
                    {hint}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/deals"
                className="px-6 py-3 rounded-xl bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 font-bold text-xs sm:text-sm transition-all shadow-sm flex items-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Explore Black Friday Deals</span>
              </Link>
              <Link
                href="/assistant"
                className="px-6 py-3 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-100 border border-slate-200 dark:border-slate-700 font-bold text-xs sm:text-sm transition-all shadow-sm flex items-center gap-2"
              >
                <Bot className="w-4 h-4 text-purple-600" />
                <span>Ask AI Advisor</span>
              </Link>
            </div>
          </div>
        </section>

        {/* COUNTDOWN BANNER SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 sm:-mt-10 relative z-20">
          <BlackFridayCountdown />
        </section>

        {/* SIGNATURE BUY, WAIT OR SKIP DECISION ENGINE */}
        <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Signature Decision Intelligence
            </h2>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1">
              Buy, Wait or Skip: Know the True Deal
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
              Every tracked product receives an objective, mathematically validated verdict powered by transparent rules and Gemini AI analysis.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-emerald-200 dark:border-emerald-900/40 shadow-sm relative overflow-hidden">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950 flex items-center justify-center text-emerald-600 dark:text-emerald-400 font-black mb-4">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold text-emerald-600 uppercase tracking-wider">Verdict</div>
              <h4 className="text-xl font-black text-slate-900 dark:text-white mt-0.5">BUY NOW</h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                The current verified price is within reach of the 365-day all-time low. Substantial discount verified after checking delivery fees, coupons, and bank offers.
              </p>
              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 text-[11px] text-emerald-700 font-semibold">
                ✓ Proven historic low benchmark
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-amber-200 dark:border-amber-900/40 shadow-sm relative overflow-hidden">
              <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950 flex items-center justify-center text-amber-600 dark:text-amber-400 font-black mb-4">
                <BarChart3 className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold text-amber-600 uppercase tracking-wider">Verdict</div>
              <h4 className="text-xl font-black text-slate-900 dark:text-white mt-0.5">WAIT</h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                Modest discount available, but price tracking indicates this item regularly drops 10-25% lower during flash weekend bank promotions.
              </p>
              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 text-[11px] text-amber-700 font-semibold">
                ⏳ Add target alert to catch upcoming drops
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-rose-200 dark:border-rose-900/40 shadow-sm relative overflow-hidden">
              <div className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-950 flex items-center justify-center text-rose-600 dark:text-rose-400 font-black mb-4">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div className="text-xs font-bold text-rose-600 uppercase tracking-wider">Verdict</div>
              <h4 className="text-xl font-black text-slate-900 dark:text-white mt-0.5">SKIP</h4>
              <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">
                Artificial markdown alert. The store inflated the listed MRP prior to Black Friday to make an ordinary price appear like a 70%+ discount.
              </p>
              <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-800 text-[11px] text-rose-700 font-semibold">
                ⚠️ Avoid inflated pre-sale markups
              </div>
            </div>
          </div>
        </section>

        {/* FEATURED BLACK FRIDAY DEALS PREVIEW */}
        <section className="py-12 bg-white dark:bg-slate-900 border-y border-slate-100 dark:border-slate-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
              <div>
                <span className="text-xs font-bold text-purple-600 uppercase tracking-wider">
                  Live Deals Radar
                </span>
                <h3 className="text-2xl font-black text-slate-900 dark:text-white mt-1">
                  Verified Black Friday Highlights
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Checked across Amazon India, Flipkart, Myntra, Nykaa, and Croma.
                </p>
              </div>

              <Link
                href="/deals"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-700 transition-colors"
              >
                <span>View all verified deals</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {DEMO_PRODUCTS.slice(0, 3).map((prod) => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="py-16 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-xs sm:text-sm font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
              Complete Transparency
            </h2>
            <h3 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1">
              How Worthly Protects Your Wallet
            </h3>
            <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">
              Three simple steps to ensure you never overpay or fall for deceptive e-commerce sales.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Multi-Store Final Price Check',
                desc: 'We match identical product variants across Amazon, Flipkart, Myntra, Nykaa, Ajio & Croma, computing actual delivery fees and verified bank coupons.',
                icon: Zap,
              },
              {
                step: '02',
                title: 'Historical Trend Reality Check',
                desc: 'We compare today’s price against 365 days of tracked data. You instantly see whether a deal is at its record low or artificially inflated before Black Friday.',
                icon: BarChart3,
              },
              {
                step: '03',
                title: 'Actionable AI Shopping Advice',
                desc: 'Ask Worthly AI any shopping question. Powered by Gemini, it gives transparent explanations on whether to buy immediately, wait for weekend drops, or skip completely.',
                icon: Bot,
              },
            ].map((item, idx) => (
              <div key={idx} className="p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-sm relative">
                <div className="text-4xl font-black text-purple-100 dark:text-purple-950 absolute top-4 right-4 pointer-events-none">
                  {item.step}
                </div>
                <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950 flex items-center justify-center text-indigo-600 dark:text-indigo-400 mb-4">
                  <item.icon className="w-5 h-5" />
                </div>
                <h4 className="text-base font-bold text-slate-900 dark:text-white">{item.title}</h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FAQ SECTION */}
        <section className="py-16 bg-slate-50 dark:bg-slate-900/60 border-t border-slate-200/60 dark:border-slate-800">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-10">
              <h3 className="text-2xl font-black text-slate-900 dark:text-white">
                Frequently Asked Questions
              </h3>
              <p className="text-xs text-slate-500 mt-1">
                Everything you need to know about Worthly price intelligence.
              </p>
            </div>

            <div className="space-y-4">
              {[
                {
                  q: 'How does Worthly calculate the final payable price?',
                  a: 'Worthly factors in verified store delivery charges, active coupon codes, and bank card instant rebates to show the actual final amount you pay at checkout, rather than just the misleading base display price.',
                },
                {
                  q: 'Can I use Worthly without creating an account?',
                  a: 'Yes! You can explore verified Black Friday deals, compare store prices, and ask Worthly AI questions directly in Demo Mode without requiring an account.',
                },
                {
                  q: 'How does the Buy, Wait or Skip recommendation work?',
                  a: 'Our transparent recommendation engine evaluates current prices against historical 90-day averages and 365-day all-time lows. If a price is inflated or has poor value, it flags SKIP. If a drop is imminent, it flags WAIT. If it is genuinely near record lows, it flags BUY.',
                },
                {
                  q: 'Can I install Worthly on my phone or laptop?',
                  a: 'Yes! Worthly is a modern Progressive Web App (PWA). You can tap "Add to Home Screen" on your mobile browser or click the install icon in Chrome/Edge on your desktop for a native-like experience.',
                },
              ].map((faq, idx) => (
                <div key={idx} className="p-5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200/70 dark:border-slate-800">
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
                    <HelpCircle className="w-4 h-4 text-indigo-600" />
                    {faq.q}
                  </h4>
                  <p className="text-xs text-slate-600 dark:text-slate-400 mt-2 leading-relaxed pl-6">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-slate-800 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2">
              <span className="font-extrabold text-slate-900 dark:text-white text-lg">
                Worthly<span className="text-indigo-600">.</span>
              </span>
              <span className="text-xs text-slate-400">| Know the price. Find the value.</span>
            </div>
            <p className="text-xs text-slate-500 mt-1">
              AI-powered Black Friday shopping intelligence and price-tracking platform.
            </p>
          </div>

          <div className="flex items-center gap-6 text-xs text-slate-500">
            <Link href="/deals" className="hover:text-indigo-600">Deals</Link>
            <Link href="/compare" className="hover:text-indigo-600">Compare</Link>
            <Link href="/assistant" className="hover:text-indigo-600">AI Assistant</Link>
            <Link href="/privacy" className="hover:text-indigo-600">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-indigo-600">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
