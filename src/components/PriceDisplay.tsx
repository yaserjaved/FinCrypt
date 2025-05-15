import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { Network } from '../types';
import { usePriceFeeds } from '../hooks/usePriceFeeds';

interface PriceDisplayProps {
  network: Network;
  amount?: string;
  showChange?: boolean;
  className?: string;
  currency?: string;
}

const PriceDisplay: React.FC<PriceDisplayProps> = ({
  network,
  amount,
  showChange = false,
  className = '',
  currency = 'inr',
}) => {
  const { price, change24h, loading, formatPrice, convert } = usePriceFeeds(network);
  
  if (loading) {
    return (
      <div className={`animate-pulse ${className}`}>
        <div className="h-5 w-20 bg-gray-200 dark:bg-secondary-700 rounded"></div>
      </div>
    );
  }

  const change = parseFloat(change24h);
  const isPositive = change >= 0;

  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <span className="font-medium">
        {amount 
          ? convert(amount, currency)
          : formatPrice({ currency, decimals: 2 })
        }
      </span>
      
      {showChange && (
        <div className={`flex items-center text-sm ${
          isPositive ? 'text-success-500' : 'text-error-500'
        }`}>
          {isPositive ? (
            <TrendingUp className="w-4 h-4 mr-1" />
          ) : (
            <TrendingDown className="w-4 h-4 mr-1" />
          )}
          <span>{isPositive ? '+' : ''}{change}%</span>
        </div>
      )}
    </div>
  );
};

export default PriceDisplay