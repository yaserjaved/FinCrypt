import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { ExchangeRatePrediction } from '../../types';
import { formatCurrency } from '../../lib/utils';
import { useCurrencyStore } from '../../store/currencyStore';
import { usePriceFeeds } from '../../hooks/usePriceFeeds';

interface ExchangeRateCardProps {
  prediction: ExchangeRatePrediction;
  onClick?: () => void;
}

const ExchangeRateCard: React.FC<ExchangeRateCardProps> = ({ prediction, onClick }) => {
  const { currency } = useCurrencyStore();
  const { convert } = usePriceFeeds(prediction.network);
  
  const rate24hChange = prediction.predictedRate24h - prediction.currentRate;
  const rate24hChangePercent = (rate24hChange / prediction.currentRate) * 100;
  const isPositiveChange = rate24hChange >= 0;
  
  return (
    <div 
      className="card p-5 cursor-pointer hover:shadow-card-hover transition-shadow"
      onClick={onClick}
    >
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-lg font-medium text-secondary-900 dark:text-white">
            {prediction.fromCurrency}/{prediction.toCurrency}
          </h3>
          <p className="text-xs text-secondary-500 dark:text-gray-400">
            AI Confidence: {(prediction.confidence * 100).toFixed(0)}%
          </p>
        </div>
        <div className={`p-2 rounded-full ${
          isPositiveChange 
            ? 'bg-success-50 dark:bg-success-500/10' 
            : 'bg-error-50 dark:bg-error-500/10'
        }`}>
          {isPositiveChange ? (
            <TrendingUp className="w-5 h-5 text-success-500" />
          ) : (
            <TrendingDown className="w-5 h-5 text-error-500" />
          )}
        </div>
      </div>
      
      <div className="mb-4">
        <div className="flex items-baseline">
          <span className="text-2xl font-bold text-secondary-900 dark:text-white">
            {convert(prediction.currentRate.toString(), currency)}
          </span>
        </div>
        <div className="mt-1 flex items-center">
          <span className={`text-sm font-medium ${
            isPositiveChange ? 'text-success-500' : 'text-error-500'
          }`}>
            {isPositiveChange ? '+' : ''}{convert(rate24hChange.toString(), currency)} 
            ({isPositiveChange ? '+' : ''}{rate24hChangePercent.toFixed(2)}%)
          </span>
          <span className="text-xs text-secondary-500 dark:text-gray-400 ml-1">
            24h forecast
          </span>
        </div>
      </div>
      
      <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
        <div className="grid grid-cols-3 gap-4">
          <div>
            <p className="text-xs text-secondary-500 dark:text-gray-400 mb-1">24h</p>
            <p className="text-sm font-medium text-secondary-900 dark:text-white">
              {convert(prediction.predictedRate24h.toString(), currency)}
            </p>
          </div>
          <div>
            <p className="text-xs text-secondary-500 dark:text-gray-400 mb-1">7d</p>
            <p className="text-sm font-medium text-secondary-900 dark:text-white">
              {convert(prediction.predictedRate7d.toString(), currency)}
            </p>
          </div>
          <div>
            <p className="text-xs text-secondary-500 dark:text-gray-400 mb-1">30d</p>
            <p className="text-sm font-medium text-secondary-900 dark:text-white">
              {convert(prediction.predictedRate30d.toString(), currency)}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExchangeRateCard;