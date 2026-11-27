# Worthly – AI-Powered Shopping Research Assistant

**Tagline**: *Know the price. Find the value.*

Worthly is a modern, responsive, and production-ready Black Friday shopping intelligence platform and installable Progressive Web App (PWA).

---

## 🌟 Key Features

- **Multi-Store Price Comparison**: Compares final payable prices (factoring in delivery fees, verified coupons, and bank card rebates) across Amazon India, Flipkart, Myntra, Nykaa, Ajio, and Croma.
- **Buy, Wait or Skip Recommendation Engine**: Transparent, mathematically backed recommendation algorithm that detects artificial pre-sale price markups.
- **Price History & Trend Analytics**: Interactive visualizations powered by Recharts comparing Black Friday discounts against 365-day all-time lows and 90-day averages.
- **Conversational AI Advisor**: Integrated with Google Gemini API to analyze deal genuineness and answer shopping questions.
- **Smart Wishlist**: Add products manually, set target price alert thresholds, and receive notifications when prices drop.
- **Smart Deal Alerts**: In-app notifications for target-price hits, flash sales, and better store offers.
- **Budget & Savings Tracker**: Monitor monthly shopping limits and proven savings achieved.
- **Progressive Web App (PWA)**: Installable on iOS, Android, macOS, and Windows with offline fallback and Service Worker caching.

---

## 🛠️ Technology Stack

- **Frontend**: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS, Lucide React
- **Visualizations**: Recharts
- **AI Engine**: Google Gemini API (`@google/genai`)
- **Database & Auth**: Supabase PostgreSQL with Row Level Security (RLS)
- **PWA**: Web App Manifest, Service Worker (`public/sw.js`), Offline Fallback (`public/offline.html`)

---

## 🚀 Getting Started

### 1. Prerequisites
- Node.js 18+ (tested on Node 24)
- npm or yarn

### 2. Installation
```bash
git clone https://github.com/NidhiLakshman/worthly-.git
cd worthly-
npm install
```

### 3. Environment Variables
Copy `.env.example` to `.env.local` and set your credentials:
```bash
cp .env.example .env.local
```

### 4. Running the Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

### 5. Production Build
```bash
npm run build
npm run start
```

---

## 🗄️ Database Setup (Supabase)

A complete PostgreSQL migration file with table definitions, foreign keys, timestamps, indexes, RLS policies, and triggers is located at:
`supabase/migrations/20261127000000_init_worthly_schema.sql`

Run this script inside your Supabase project's SQL Editor to set up all tables:
- `profiles`
- `shopping_categories`
- `stores`
- `products`
- `product_prices`
- `price_history`
- `wishlist_items`
- `price_alerts`
- `notifications`
- `ai_conversations` & `ai_messages`
- `shopping_history`
- `coupons`

---

## 📱 PWA Installation

- **On Mobile (iOS Safari)**: Tap the Share button and select "Add to Home Screen".
- **On Android (Chrome)**: Tap the three dots menu and select "Install app" or "Add to Home screen".
- **On Desktop (Chrome / Edge)**: Click the Install icon in the address bar.

---

## 📄 License
MIT License.
