import useSWR from 'swr';

const COINGECKO_API = 'https://api.coingecko.com/api/v3';

interface CoinPrice {
  [key: string]: {
    [currency: string]: number;
  };
}

export const useCryptoPrice = (coinIds: string[], currencies: string[] = ['usd', 'inr', 'eur']) => {
  const { data, error, isLoading } = useSWR<CoinPrice>(
    `${COINGECKO_API}/simple/price?ids=${coinIds.join(',')}&vs_currencies=${currencies.join(',')}`,
    async (url) => {
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('Failed to fetch prices');
      }
      return response.json();
    },
    {
      refreshInterval: 30000, // Refresh every 30 seconds
      revalidateOnFocus: true,
    }
  );

  return {
    prices: data,
    error,
    isLoading,
  };
};

export const getCoinIdBySymbol = (symbol: string): string => {
  const mapping: { [key: string]: string } = {
    'ETH': 'ethereum',
    'MATIC': 'matic-network',
    'SOL': 'solana',
  };
  return mapping[symbol.toUpperCase()] || symbol.toLowerCase();
};

export const formatPrice = (price: number, currency: string): string => {
  const formatter = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency.toUpperCase(),
    minimumFractionDigits: 2,
    maximumFractionDigits: 6,
  });
  return formatter.format(price);
};