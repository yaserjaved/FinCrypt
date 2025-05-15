import useSWR from 'swr';
import { Decimal } from 'decimal.js';
import { Network } from '../types';

const COINGECKO_API = 'https://api.coingecko.com/api/v3';
const MAX_RETRIES = 3;
const RETRY_DELAY = 1000; // 1 second
const CACHE_DURATION = 15000; // 15 seconds - reduced for more frequent updates

interface PriceData {
  [symbol: string]: {
    [currency: string]: number;
  };
}

interface PriceFeed {
  price: string;
  change24h: string;
  loading: boolean;
  error: Error | null;
  formatPrice: (options?: { currency?: string; decimals?: number }) => string;
  convert: (amount: string, toCurrency?: string) => string;
}

const CURRENCY_SYMBOLS: { [key: string]: string } = {
  usd: '$',
  eur: '€',
  gbp: '£',
  jpy: '¥',
  inr: '₹',
};

const NETWORK_TOKENS: { [key in Network]: string } = {
  [Network.ETH_SEPOLIA]: 'ethereum',
  [Network.POLYGON_MUMBAI]: 'matic-network',
  [Network.SOLANA_DEVNET]: 'solana',
};

// Updated initial price data with more accurate values
const INITIAL_PRICE_DATA: { [key: string]: { [currency: string]: number } } = {
  ethereum: {
    inr: 182000,
    usd: 2200,
    eur: 2050,
    gbp: 1750,
    jpy: 325000,
    inr_24h_change: 1.5,
    usd_24h_change: 1.5
  },
  'matic-network': {
    inr: 82,
    usd: 1,
    eur: 0.93,
    gbp: 0.79,
    jpy: 148,
    inr_24h_change: 0.8,
    usd_24h_change: 0.8
  },
  solana: {
    inr: 8200,
    usd: 100,
    eur: 93,
    gbp: 79,
    jpy: 14800,
    inr_24h_change: 2.2,
    usd_24h_change: 2.2
  }
};

// Enhanced price cache with validation
class PriceCache {
  private cache: Map<string, { data: PriceData; timestamp: number }> = new Map();
  private readonly duration: number;

  constructor(duration: number) {
    this.duration = duration;
  }

  get(key: string): PriceData | null {
    const cached = this.cache.get(key);
    if (!cached) return null;
    
    if (Date.now() - cached.timestamp > this.duration) {
      this.cache.delete(key);
      return null;
    }
    
    return cached.data;
  }

  set(key: string, data: PriceData): void {
    this.cache.set(key, { data, timestamp: Date.now() });
  }

  clear(): void {
    this.cache.clear();
  }
}

const priceCache = new PriceCache(CACHE_DURATION);

// Enhanced fetch with validation and retry
const fetchWithRetry = async (url: string, retries = MAX_RETRIES): Promise<PriceData> => {
  try {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), 5000); // 5s timeout

    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timeoutId);

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    
    // Validate data structure
    if (!data || typeof data !== 'object') {
      throw new Error('Invalid data structure');
    }

    return data;
  } catch (error) {
    if (retries > 0) {
      await new Promise(resolve => setTimeout(resolve, RETRY_DELAY * (MAX_RETRIES - retries + 1)));
      return fetchWithRetry(url, retries - 1);
    }
    throw error;
  }
};

// Price conversion utility
const convertPrice = (amount: string, price: number, currency: string): string => {
  try {
    const converted = new Decimal(amount).times(price);
    const symbol = CURRENCY_SYMBOLS[currency.toLowerCase()] || '';
    return `${symbol}${converted.toFixed(2)}`;
  } catch (err) {
    console.warn('Price conversion error:', err);
    return `${CURRENCY_SYMBOLS[currency.toLowerCase()] || ''}0.00`;
  }
};

export const usePriceFeeds = (
  network: Network,
  currencies: string[] = ['inr', 'usd', 'eur', 'gbp', 'jpy']
): PriceFeed => {
  const tokenId = NETWORK_TOKENS[network];
  const vs_currencies = [...currencies, ...currencies.map(c => `${c}_24h_change`)].join(',');
  const cacheKey = `${tokenId}-${vs_currencies}`;

  const { data, error } = useSWR<PriceData>(
    `${COINGECKO_API}/simple/price?ids=${tokenId}&vs_currencies=${vs_currencies}&include_24hr_change=true`,
    async (url) => {
      // Check cache first
      const cached = priceCache.get(cacheKey);
      if (cached) return cached;

      try {
        const data = await fetchWithRetry(url);
        
        // Validate token data
        if (!data[tokenId] || typeof data[tokenId] !== 'object') {
          console.warn('Invalid token data, using fallback');
          return { [tokenId]: INITIAL_PRICE_DATA[tokenId] };
        }

        // Validate price data
        for (const currency of currencies) {
          const price = data[tokenId][currency.toLowerCase()];
          if (typeof price !== 'number' || isNaN(price) || price < 0) {
            console.warn(`Invalid price for ${currency}, using fallback`);
            data[tokenId][currency.toLowerCase()] = INITIAL_PRICE_DATA[tokenId][currency.toLowerCase()];
          }
        }
        
        priceCache.set(cacheKey, data);
        return data;
      } catch (err) {
        console.warn('Price feed error:', err);
        return { [tokenId]: INITIAL_PRICE_DATA[tokenId] };
      }
    },
    {
      refreshInterval: CACHE_DURATION,
      revalidateOnFocus: true,
      dedupingInterval: 5000,
      fallbackData: { [tokenId]: INITIAL_PRICE_DATA[tokenId] },
      shouldRetryOnError: false
    }
  );

  const formatPrice = (options: { currency?: string; decimals?: number } = {}) => {
    const { currency = 'inr', decimals = 2 } = options;
    const currencyLower = currency.toLowerCase();
    
    const priceData = data?.[tokenId] || INITIAL_PRICE_DATA[tokenId];
    const price = priceData[currencyLower];
    const symbol = CURRENCY_SYMBOLS[currencyLower] || '';
    
    return `${symbol}${new Decimal(price).toFixed(decimals)}`;
  };

  const convert = (amount: string, toCurrency: string = 'inr'): string => {
    const currencyLower = toCurrency.toLowerCase();
    const priceData = data?.[tokenId] || INITIAL_PRICE_DATA[tokenId];
    return convertPrice(amount, priceData[currencyLower], currencyLower);
  };

  const getChange24h = (): string => {
    const priceData = data?.[tokenId] || INITIAL_PRICE_DATA[tokenId];
    const change = priceData.inr_24h_change || priceData.usd_24h_change || 0;
    return new Decimal(change).toFixed(2);
  };

  return {
    price: formatPrice(),
    change24h: getChange24h(),
    loading: !error && !data,
    error: error || null,
    formatPrice,
    convert,
  };
};