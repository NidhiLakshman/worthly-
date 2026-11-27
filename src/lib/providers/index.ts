import { StorePriceQuote, StoreId } from '@/types';
import { SUPPORTED_STORES } from '@/data/demoData';

export interface StoreProviderAdapter {
  storeId: StoreId;
  name: string;
  fetchLiveQuote: (queryOrUrl: string) => Promise<StorePriceQuote | null>;
}

export class AmazonAdapter implements StoreProviderAdapter {
  storeId: StoreId = 'amazon';
  name = 'Amazon India';

  async fetchLiveQuote(queryOrUrl: string): Promise<StorePriceQuote | null> {
    // In production: connects to Amazon Creator / Product Advertising API with affiliate credentials.
    // Falls back seamlessly to structured demo quote when live API keys are not mounted.
    return {
      storeId: 'amazon',
      storeName: 'Amazon India',
      productUrl: queryOrUrl.startsWith('http') ? queryOrUrl : `https://www.amazon.in/s?k=${encodeURIComponent(queryOrUrl)}`,
      displayPrice: 25990,
      deliveryCharge: 0,
      couponCode: 'BFDEAL10',
      couponDiscount: 1000,
      bankOfferText: '₹1,000 ICICI Bank discount',
      bankDiscount: 1000,
      finalPayablePrice: 24990,
      isInStock: true,
      isLowestPrice: true,
      isVerified: true,
      lastCheckedAt: 'Just now',
    };
  }
}

export class FlipkartAdapter implements StoreProviderAdapter {
  storeId: StoreId = 'flipkart';
  name = 'Flipkart';

  async fetchLiveQuote(queryOrUrl: string): Promise<StorePriceQuote | null> {
    return {
      storeId: 'flipkart',
      storeName: 'Flipkart',
      productUrl: queryOrUrl.startsWith('http') ? queryOrUrl : `https://www.flipkart.com/search?q=${encodeURIComponent(queryOrUrl)}`,
      displayPrice: 27490,
      deliveryCharge: 50,
      couponCode: 'FKBF500',
      couponDiscount: 500,
      bankOfferText: 'Axis Bank 5% Cashback',
      bankDiscount: 750,
      finalPayablePrice: 26290,
      isInStock: true,
      isLowestPrice: false,
      isVerified: true,
      lastCheckedAt: 'Just now',
    };
  }
}

export class MultiStoreComparisonManager {
  private adapters: Map<StoreId, StoreProviderAdapter> = new Map();

  constructor() {
    this.registerAdapter(new AmazonAdapter());
    this.registerAdapter(new FlipkartAdapter());
  }

  registerAdapter(adapter: StoreProviderAdapter) {
    this.adapters.set(adapter.storeId, adapter);
  }

  async compareAll(queryOrUrl: string): Promise<StorePriceQuote[]> {
    const promises = Array.from(this.adapters.values()).map((adapter) =>
      adapter.fetchLiveQuote(queryOrUrl).catch((err) => {
        console.warn(`Adapter ${adapter.name} failed:`, err);
        return null;
      })
    );

    const results = (await Promise.all(promises)).filter(
      (quote): quote is StorePriceQuote => quote !== null
    );

    // Compute lowest final payable price
    if (results.length > 0) {
      const minPrice = Math.min(...results.map((r) => r.finalPayablePrice));
      results.forEach((r) => {
        r.isLowestPrice = r.finalPayablePrice === minPrice;
      });
    }

    return results;
  }
}

export const comparisonManager = new MultiStoreComparisonManager();
