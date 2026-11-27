'use client';

import React, { useState, useEffect } from 'react';
import { Timer, Sparkles } from 'lucide-react';

interface CountdownProps {
  compact?: boolean;
}

export const BlackFridayCountdown: React.FC<CountdownProps> = ({ compact = false }) => {
  const [timeLeft, setTimeLeft] = useState<{
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
    isLive: boolean;
    isEnded: boolean;
  }>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isLive: true,
    isEnded: false,
  });

  useEffect(() => {
    // Configurable sale window
    const targetEnd = new Date();
    targetEnd.setDate(targetEnd.getDate() + 3);
    targetEnd.setHours(23, 59, 59, 999);

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const difference = targetEnd.getTime() - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isLive: false, isEnded: true });
        clearInterval(interval);
      } else {
        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        setTimeLeft({ days, hours, minutes, seconds, isLive: true, isEnded: false });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  if (compact) {
    return (
      <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-purple-50 dark:bg-purple-950/40 border border-purple-200 dark:border-purple-800/50 text-purple-900 dark:text-purple-200 text-xs font-semibold">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-purple-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-2 w-2 bg-purple-600"></span>
        </span>
        <Timer className="w-3.5 h-3.5 text-purple-600 dark:text-purple-400" />
        <span>BF Sale Ends in:</span>
        <span className="font-mono font-bold text-indigo-700 dark:text-indigo-400">
          {timeLeft.days}d {timeLeft.hours}h {timeLeft.minutes}m {timeLeft.seconds}s
        </span>
      </div>
    );
  }

  return (
    <div className="w-full bg-gradient-to-r from-purple-900 via-indigo-900 to-slate-900 text-white p-6 sm:p-8 rounded-2xl shadow-xl border border-purple-800/40 relative overflow-hidden">
      {/* Decorative background glow */}
      <div className="absolute top-0 right-0 -mr-16 -mt-16 w-64 h-64 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -ml-16 -mb-16 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-purple-200 text-xs font-semibold backdrop-blur-md mb-2">
            <Sparkles className="w-3.5 h-3.5 text-yellow-300" />
            <span>Black Friday Official Deals Live</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
            Verified Price Drops Active
          </h2>
          <p className="text-purple-200 text-sm mt-1 max-w-xl">
            Real-time multi-store price monitoring is actively scanning Amazon, Flipkart, Myntra, Nykaa & Croma.
          </p>
        </div>

        <div className="grid grid-cols-4 gap-2 sm:gap-3 text-center">
          {[
            { label: 'Days', val: timeLeft.days },
            { label: 'Hours', val: timeLeft.hours },
            { label: 'Mins', val: timeLeft.minutes },
            { label: 'Secs', val: timeLeft.seconds },
          ].map((item, idx) => (
            <div
              key={idx}
              className="bg-white/10 backdrop-blur-md border border-white/10 rounded-xl px-3 py-2 sm:px-4 sm:py-3 min-w-[64px]"
            >
              <div className="text-xl sm:text-2xl font-black font-mono tracking-tight text-white">
                {String(item.val).padStart(2, '0')}
              </div>
              <div className="text-[10px] uppercase font-semibold text-purple-200 tracking-wider mt-0.5">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
