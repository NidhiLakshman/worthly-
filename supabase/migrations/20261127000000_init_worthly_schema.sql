# Supabase Database Migration for Worthly
# Run this in your Supabase SQL Editor or via Supabase CLI

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- 1. PROFILES
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL,
  full_name TEXT,
  avatar_url TEXT,
  monthly_budget NUMERIC(10, 2) DEFAULT 25000.00,
  currency TEXT DEFAULT 'INR',
  notify_price_drop BOOLEAN DEFAULT true,
  notify_target_met BOOLEAN DEFAULT true,
  notify_flash_deals BOOLEAN DEFAULT true,
  notify_push_enabled BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. SHOPPING CATEGORIES
CREATE TABLE IF NOT EXISTS public.shopping_categories (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  icon TEXT,
  description TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 3. STORES
CREATE TABLE IF NOT EXISTS public.stores (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  code TEXT UNIQUE NOT NULL,
  logo_url TEXT,
  website_url TEXT,
  affiliate_enabled BOOLEAN DEFAULT false,
  rating NUMERIC(2, 1) DEFAULT 4.5,
  is_verified BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 4. PRODUCTS
CREATE TABLE IF NOT EXISTS public.products (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  brand TEXT,
  category_id TEXT REFERENCES public.shopping_categories(id),
  description TEXT,
  image_url TEXT,
  base_mrp NUMERIC(10, 2) NOT NULL,
  current_lowest_price NUMERIC(10, 2) NOT NULL,
  all_time_low_price NUMERIC(10, 2),
  all_time_high_price NUMERIC(10, 2),
  avg_price NUMERIC(10, 2),
  recommendation_status TEXT CHECK (recommendation_status IN ('BUY', 'WAIT', 'SKIP')) DEFAULT 'WAIT',
  recommendation_reason TEXT,
  confidence_score NUMERIC(3, 2) DEFAULT 0.85,
  is_black_friday_deal BOOLEAN DEFAULT false,
  bf_discount_percent INT DEFAULT 0,
  is_demo BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 5. PRODUCT PRICES (Store-specific current prices)
CREATE TABLE IF NOT EXISTS public.product_prices (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID REFERENCES public.products(id) ON DELETE CASCADE,
  store_id TEXT REFERENCES public.stores(id) ON DELETE CASCADE,
  product_url TEXT,
  display_price NUMERIC(10, 2) NOT NULL,
  delivery_charge NUMERIC(10, 2) DEFAULT 0.00,
  coupon_code TEXT,
  coupon_discount NUMERIC(10, 2) DEFAULT 0.00,
  bank_offer_text TEXT,
  bank_discount NUMERIC(10, 2) DEFAULT 0.00,
  final_payable_price NUMERIC(10, 2) NOT NULL,
  is_in_stock BOOLEAN DEFAULT true,
  is_lowest_price BOOLEAN DEFAULT false,
  is_verified BOOLEAN DEFAULT true,
  last_checked_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(product_id, store_id)
);

-- 6. PRICE HISTORY OBSERVATIONS
CREATE TABLE IF NOT EXISTS public.price_history (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  product_id UUID REFERENCES public.products(id) ON DELETE CASCADE,
  store_id TEXT REFERENCES public.stores(id),
  recorded_price NUMERIC(10, 2) NOT NULL,
  event_note TEXT, -- e.g. 'Normal', 'Festival Sale', 'Black Friday Sneak Peek', 'Black Friday Official'
  observed_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- 7. USER WISHLIST
CREATE TABLE IF NOT EXISTS public.wishlist_items (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
  custom_name TEXT,
  custom_url TEXT,
  image_url TEXT,
  category_id TEXT REFERENCES public.shopping_categories(id),
  store_name TEXT,
  current_price NUMERIC(10, 2) NOT NULL,
  target_price NUMERIC(10, 2) NOT NULL,
  original_added_price NUMERIC(10, 2),
  notes TEXT,
  priority TEXT CHECK (priority IN ('HIGH', 'MEDIUM', 'LOW')) DEFAULT 'MEDIUM',
  is_purchased BOOLEAN DEFAULT false,
  is_target_met BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 8. PRICE ALERTS
CREATE TABLE IF NOT EXISTS public.price_alerts (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  product_id UUID REFERENCES public.products(id) ON DELETE CASCADE,
  target_price NUMERIC(10, 2) NOT NULL,
  alert_type TEXT CHECK (alert_type IN ('TARGET_MET', 'PRICE_DROP', 'BETTER_STORE_DEAL', 'FLASH_SALE', 'COUPON_EXPIRING')) NOT NULL,
  is_active BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 9. NOTIFICATIONS
CREATE TABLE IF NOT EXISTS public.notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT NOT NULL,
  message TEXT NOT NULL,
  type TEXT CHECK (type IN ('PRICE_DROP', 'TARGET_MET', 'BETTER_DEAL', 'COUPON', 'FLASH_SALE', 'SYSTEM')) NOT NULL,
  product_id UUID REFERENCES public.products(id) ON DELETE SET NULL,
  link_url TEXT,
  is_read BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 10. AI CONVERSATIONS & MESSAGES
CREATE TABLE IF NOT EXISTS public.ai_conversations (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  title TEXT DEFAULT 'Black Friday Shopping Assistant Chat',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS public.ai_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  conversation_id UUID REFERENCES public.ai_conversations(id) ON DELETE CASCADE,
  role TEXT CHECK (role IN ('user', 'assistant', 'system')) NOT NULL,
  content TEXT NOT NULL,
  metadata JSONB DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 11. USER BUDGETS & PURCHASES
CREATE TABLE IF NOT EXISTS public.shopping_history (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE,
  product_name TEXT NOT NULL,
  category_id TEXT REFERENCES public.shopping_categories(id),
  store_name TEXT,
  purchased_price NUMERIC(10, 2) NOT NULL,
  mrp_price NUMERIC(10, 2),
  saved_amount NUMERIC(10, 2),
  purchase_date DATE DEFAULT CURRENT_DATE,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- 12. COUPONS & DEAL OFFERS
CREATE TABLE IF NOT EXISTS public.coupons (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  store_id TEXT REFERENCES public.stores(id),
  code TEXT NOT NULL,
  discount_description TEXT NOT NULL,
  min_spend NUMERIC(10, 2) DEFAULT 0,
  max_discount NUMERIC(10, 2),
  expires_at TIMESTAMPTZ,
  is_verified BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- ROW LEVEL SECURITY (RLS)
ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shopping_categories ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.stores ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.product_prices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.price_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.wishlist_items ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.price_alerts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_conversations ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.ai_messages ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.shopping_history ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.coupons ENABLE ROW LEVEL SECURITY;

-- PUBLIC READ ACCESS FOR SHARED PRODUCT & STORE CATALOG
CREATE POLICY "Public categories are readable by everyone" ON public.shopping_categories FOR SELECT USING (true);
CREATE POLICY "Public stores are readable by everyone" ON public.stores FOR SELECT USING (true);
CREATE POLICY "Public products are readable by everyone" ON public.products FOR SELECT USING (true);
CREATE POLICY "Public prices are readable by everyone" ON public.product_prices FOR SELECT USING (true);
CREATE POLICY "Public price history is readable by everyone" ON public.price_history FOR SELECT USING (true);
CREATE POLICY "Public coupons are readable by everyone" ON public.coupons FOR SELECT USING (true);

-- USER ISOLATION POLICIES
CREATE POLICY "Users can view and manage their own profile" ON public.profiles
  FOR ALL USING (auth.uid() = id);

CREATE POLICY "Users can manage their own wishlist" ON public.wishlist_items
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own price alerts" ON public.price_alerts
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own notifications" ON public.notifications
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own ai conversations" ON public.ai_conversations
  FOR ALL USING (auth.uid() = user_id);

CREATE POLICY "Users can manage their own ai messages" ON public.ai_messages
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM public.ai_conversations
      WHERE ai_conversations.id = ai_messages.conversation_id
      AND ai_conversations.user_id = auth.uid()
    )
  );

CREATE POLICY "Users can manage their own shopping history" ON public.shopping_history
  FOR ALL USING (auth.uid() = user_id);

-- TRIGGER FOR NEW USER PROFILE CREATION
CREATE OR REPLACE FUNCTION public.handle_new_user()
RETURNS trigger AS $$
BEGIN
  INSERT INTO public.profiles (id, email, full_name, avatar_url)
  VALUES (
    new.id,
    new.email,
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'avatar_url'
  );
  RETURN new;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

DROP TRIGGER IF EXISTS on_auth_user_created ON auth.users;
CREATE TRIGGER on_auth_user_created
  AFTER INSERT ON auth.users
  FOR EACH ROW EXECUTE PROCEDURE public.handle_new_user();
