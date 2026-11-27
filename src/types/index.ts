export type CategoryId =
  | 'electronics'
  | 'beauty-skincare'
  | 'fashion'
  | 'accessories'
  | 'home-living'
  | 'footwear'
  | 'other';

export type StoreId =
  | 'amazon'
  | 'flipkart'
  | 'myntra'
  | 'nykaa'
  | 'ajio'
  | 'croma';

export type RecommendationType = 'BUY' | 'WAIT' | 'SKIP';

export interface Store {
  id: StoreId;
  name: string;
  code: string;
  logo: string;
  website: string;
  rating: number;
  isVerified: boolean;
  color: string;
}

export interface StorePriceQuote {
  storeId: StoreId;
  storeName: string;
  productUrl: string;
  displayPrice: number;
  deliveryCharge: number;
  couponCode?: string;
  couponDiscount: number;
  bankOfferText?: string;
  bankDiscount: number;
  finalPayablePrice: number;
  isInStock: boolean;
  isLowestPrice: boolean;
  isVerified: boolean;
  lastCheckedAt: string;
}

export interface PriceHistoryPoint {
  date: string;
  price: number;
  eventNote?: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: CategoryId;
  description: string;
  imageUrl: string;
  mrp: number;
  currentLowestPrice: number;
  allTimeLowPrice: number;
  allTimeHighPrice: number;
  avgPrice: number;
  recommendation: RecommendationType;
  recommendationReason: string;
  confidenceScore: number;
  isBlackFridayDeal: boolean;
  bfDiscountPercent: number;
  isDemo?: boolean;
  prices: StorePriceQuote[];
  priceHistory: PriceHistoryPoint[];
  rating?: number;
  ratingCount?: number;
  updatedAt: string;
}

export interface WishlistItem {
  id: string;
  userId?: string;
  productId?: string;
  name: string;
  url?: string;
  imageUrl: string;
  category: CategoryId;
  storeName: string;
  currentPrice: number;
  targetPrice: number;
  originalAddedPrice: number;
  notes?: string;
  priority: 'HIGH' | 'MEDIUM' | 'LOW';
  isTargetMet: boolean;
  isPurchased: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface DealAlert {
  id: string;
  userId?: string;
  productId?: string;
  productName?: string;
  type: 'PRICE_DROP' | 'TARGET_MET' | 'BETTER_DEAL' | 'COUPON' | 'FLASH_SALE' | 'SYSTEM';
  title: string;
  message: string;
  linkUrl?: string;
  isRead: boolean;
  createdAt: string;
}

export interface CouponOffer {
  id: string;
  storeId: StoreId;
  storeName: string;
  code: string;
  description: string;
  minSpend: number;
  maxDiscount?: number;
  expiresAt: string;
  isVerified: boolean;
}

export interface ShoppingBudget {
  monthlyBudget: number;
  currency: string;
  spentAmount: number;
  estimatedSavings: number;
  wishlistTotal: number;
}
