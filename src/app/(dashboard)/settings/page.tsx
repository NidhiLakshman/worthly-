'use client';

import React, { useState } from 'react';
import { User, Bell, Shield, Smartphone, Download, CheckCircle2 } from 'lucide-react';

export default function SettingsPage() {
  const [notifyDrops, setNotifyDrops] = useState(true);
  const [notifyTargets, setNotifyTargets] = useState(true);
  const [notifyFlash, setNotifyFlash] = useState(true);
  const [budgetVal, setBudgetVal] = useState('25000');
  const [savedSuccess, setSavedSuccess] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <div>
        <h1 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
          Profile & Application Settings
        </h1>
        <p className="text-xs text-slate-500 mt-1">
          Configure notification preferences, target alert triggers, and PWA installation options.
        </p>
      </div>

      {savedSuccess && (
        <div className="p-4 rounded-xl bg-emerald-50 dark:bg-emerald-950 border border-emerald-300 dark:border-emerald-800 text-emerald-800 dark:text-emerald-300 text-xs font-bold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4" />
          <span>Preferences updated successfully!</span>
        </div>
      )}

      {/* Profile Form */}
      <form onSubmit={handleSave} className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-5 text-xs">
        <h3 className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-2">
          <User className="w-4 h-4 text-indigo-600" />
          <span>Personal Shopper Details</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Display Name
            </label>
            <input
              type="text"
              defaultValue="Nidhi Lakshman"
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
            />
          </div>

          <div>
            <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Email Address
            </label>
            <input
              type="email"
              defaultValue="demo@worthly.app"
              disabled
              className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-100 dark:bg-slate-800/50 text-slate-500 cursor-not-allowed"
            />
          </div>
        </div>

        <div>
          <label className="block font-semibold text-slate-700 dark:text-slate-300 mb-1">
            Monthly Black Friday Shopping Budget (₹)
          </label>
          <input
            type="number"
            value={budgetVal}
            onChange={(e) => setBudgetVal(e.target.value)}
            className="w-full px-3 py-2 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white"
          />
        </div>

        <div className="pt-4 border-t border-slate-100 dark:border-slate-800">
          <h4 className="font-bold text-slate-900 dark:text-white mb-3 flex items-center gap-2">
            <Bell className="w-4 h-4 text-purple-600" />
            <span>Black Friday Alert Triggers</span>
          </h4>

          <div className="space-y-3">
            {[
              { label: 'Alert when a wishlist product reaches target price', val: notifyTargets, set: setNotifyTargets },
              { label: 'Notify on significant price drop (> 15% drop)', val: notifyDrops, set: setNotifyDrops },
              { label: 'Notify on verified limited-time flash deals', val: notifyFlash, set: setNotifyFlash },
            ].map((pref, idx) => (
              <label key={idx} className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={pref.val}
                  onChange={(e) => pref.set(e.target.checked)}
                  className="w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500"
                />
                <span className="text-slate-700 dark:text-slate-300">{pref.label}</span>
              </label>
            ))}
          </div>
        </div>

        <div className="pt-4 flex justify-end">
          <button
            type="submit"
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold transition-colors shadow-sm"
          >
            Save Preferences
          </button>
        </div>
      </form>

      {/* PWA Installation Card */}
      <div className="bg-gradient-to-r from-purple-900 to-indigo-900 text-white p-6 rounded-2xl shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-white/10 text-purple-200 text-[10px] font-bold mb-2">
            <Smartphone className="w-3 h-3" />
            <span>Progressive Web App (PWA)</span>
          </div>
          <h3 className="text-lg font-bold">Install Worthly on Your Device</h3>
          <p className="text-xs text-purple-200 mt-1 max-w-lg">
            Add Worthly to your Home Screen on iOS, Android, macOS, or Windows for fast, offline-ready deal tracking and full-screen shopping intelligence.
          </p>
        </div>

        <button
          onClick={() => {
            alert('To install Worthly on mobile: tap Share -> Add to Home Screen. On Chrome/Edge desktop: click the install icon in the address bar.');
          }}
          className="px-4 py-2.5 rounded-xl bg-white text-indigo-900 hover:bg-purple-50 text-xs font-bold transition-all shadow-md flex items-center justify-center gap-2 shrink-0"
        >
          <Download className="w-4 h-4" />
          <span>Install Guide</span>
        </button>
      </div>
    </div>
  );
}
