import React from 'react';
import Link from 'next/link';

interface LogoProps {
  className?: string;
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({
  className = '',
  showTagline = false,
  size = 'md',
}) => {
  const iconSizes = {
    sm: 'w-7 h-7 text-xs',
    md: 'w-9 h-9 text-sm',
    lg: 'w-12 h-12 text-base',
  };

  const textSizes = {
    sm: 'text-lg',
    md: 'text-xl',
    lg: 'text-2xl',
  };

  return (
    <Link href="/" className={`inline-flex items-center gap-2.5 group ${className}`}>
      {/* Minimalist 'W' branded badge */}
      <div
        className={`${iconSizes[size]} rounded-xl bg-gradient-to-tr from-purple-700 via-indigo-600 to-violet-500 flex items-center justify-center text-white font-extrabold shadow-md shadow-indigo-500/20 group-hover:scale-105 transition-transform duration-200`}
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="w-5 h-5 text-white"
        >
          <polyline points="4 6 8.5 18 12 11 15.5 18 20 6" />
        </svg>
      </div>

      <div className="flex flex-col">
        <span
          className={`font-bold tracking-tight text-slate-900 dark:text-white ${textSizes[size]}`}
        >
          Worthly<span className="text-indigo-600">.</span>
        </span>
        {showTagline && (
          <span className="text-[10px] tracking-wide text-slate-500 dark:text-slate-400 font-medium -mt-1">
            Know the price. Find the value.
          </span>
        )}
      </div>
    </Link>
  );
};
