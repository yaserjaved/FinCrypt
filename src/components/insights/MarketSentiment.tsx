import React, { memo } from 'react';
import { TrendingUp, TrendingDown, ChevronRight } from 'lucide-react';
import { Network } from '../../types';
import PriceDisplay from '../PriceDisplay';
import { useCurrencyStore } from '../../store/currencyStore';

interface MarketSentimentProps {
  sentiment: {
    eth: {
      sentiment: string;
      confidence: number;
      factors: string[];
    };
    market: {
      overall: string;
      volatility: string;
      trend: string;
    };
  };
}

const MarketSentiment: React.FC<MarketSentimentProps> = memo(({ sentiment }) => {
  const { currency } = useCurrencyStore();

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="p-4 bg-gray-50 dark:bg-secondary-800 rounded-lg">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-medium text-secondary-900 dark:text-white">Market Sentiment</h3>
          <span className={`px-2 py-1 rounded-full text-xs ${
            sentiment.eth.sentiment === 'Bullish'
              ? 'bg-success-50 text-success-700 dark:bg-success-500/10 dark:text-success-400'
              : 'bg-error-50 text-error-700 dark:bg-error-500/10 dark:text-error-400'
          }`}>
            {sentiment.eth.sentiment}
          </span>
        </div>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-secondary-600 dark:text-gray-400">AI Confidence</span>
              <span className="text-secondary-900 dark:text-white font-medium">
                {sentiment.eth.confidence.toFixed(1)}%
              </span>
            </div>
            <div className="h-2 bg-gray-200 dark:bg-secondary-700 rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary-600 rounded-full transition-all duration-500"
                style={{ width: `${sentiment.eth.confidence}%` }}
              ></div>
            </div>
          </div>
          <div>
            <h4 className="text-sm text-secondary-600 dark:text-gray-400 mb-2">Key Factors</h4>
            <ul className="space-y-2">
              {sentiment.eth.factors.map((factor, index) => (
                <li key={index} className="flex items-center text-sm">
                  <ChevronRight className="w-4 h-4 text-primary-600 mr-2" />
                  <span className="text-secondary-900 dark:text-white">{factor}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="p-4 bg-gray-50 dark:bg-secondary-800 rounded-lg">
        <h3 className="font-medium text-secondary-900 dark:text-white mb-4">Live Market Data</h3>
        <div className="space-y-4">
          <div className="flex justify-between items-center pb-2 border-b border-gray-200 dark:border-secondary-700">
            <span className="text-secondary-600 dark:text-gray-400">ETH/USD</span>
            <PriceDisplay network={Network.ETH_SEPOLIA} showChange={true} currency={currency} />
          </div>
          <div className="flex justify-between items-center pb-2 border-b border-gray-200 dark:border-secondary-700">
            <span className="text-secondary-600 dark:text-gray-400">MATIC/USD</span>
            <PriceDisplay network={Network.POLYGON_MUMBAI} showChange={true} currency={currency} />
          </div>
          <div className="flex justify-between items-center">
            <span className="text-secondary-600 dark:text-gray-400">SOL/USD</span>
            <PriceDisplay network={Network.SOLANA_DEVNET} showChange={true} currency={currency} />
          </div>
        </div>
      </div>
    </div>
  );
});

MarketSentiment.displayName = 'MarketSentiment';

export default MarketSentiment;