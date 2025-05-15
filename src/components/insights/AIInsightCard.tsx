import React from 'react';
import { Brain, TrendingUp, TrendingDown, AlertTriangle } from 'lucide-react';
import { Network } from '../../types';
import { usePriceFeeds } from '../../hooks/usePriceFeeds';
import { useCurrencyStore } from '../../store/currencyStore';
import { Link } from 'react-router-dom';

interface AIInsightCardProps {
  network: Network;
}

const AIInsightCard: React.FC<AIInsightCardProps> = ({ network }) => {
  const { currency } = useCurrencyStore();
  const { price, change24h, convert } = usePriceFeeds(network);

  // Simulated AI analysis
  const getAIAnalysis = () => {
    const change = parseFloat(change24h);
    const confidence = Math.random() * 20 + 80; // 80-100%

    if (change > 5) {
      return {
        sentiment: 'Bullish',
        prediction: 'Strong upward trend likely to continue',
        factors: [
          'High trading volume',
          'Positive market sentiment',
          'Strong technical indicators'
        ],
        color: 'success'
      };
    } else if (change > 0) {
      return {
        sentiment: 'Mildly Bullish',
        prediction: 'Moderate growth expected',
        factors: [
          'Stable market conditions',
          'Growing adoption',
          'Positive momentum'
        ],
        color: 'primary'
      };
    } else if (change > -5) {
      return {
        sentiment: 'Neutral',
        prediction: 'Sideways movement expected',
        factors: [
          'Market consolidation',
          'Mixed signals',
          'Low volatility'
        ],
        color: 'secondary'
      };
    } else {
      return {
        sentiment: 'Cautious',
        prediction: 'Potential support level nearby',
        factors: [
          'Market correction',
          'Oversold conditions',
          'Historical support levels'
        ],
        color: 'warning'
      };
    }
  };

  const analysis = getAIAnalysis();
  const isPositive = parseFloat(change24h) >= 0;

  return (
    <section>
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-secondary-900 dark:text-white">
          AI Market Analysis
        </h2>
        <Link to="/insights" className="text-primary-600 dark:text-primary-400 hover:underline flex items-center text-sm">
          View all
          <svg className="w-4 h-4 ml-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M5 12h14M12 5l7 7-7 7"/>
          </svg>
        </Link>
      </div>

      <div className="bg-white dark:bg-secondary-800 rounded-lg p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <Brain className="w-6 h-6 text-primary-600 mr-2" />
            <h3 className="text-lg font-medium text-secondary-900 dark:text-white">
              Market Analysis
            </h3>
          </div>
          <span className={`px-2 py-1 rounded-full text-xs ${
            analysis.color === 'success' ? 'bg-success-50 text-success-700 dark:bg-success-500/10 dark:text-success-400' :
            analysis.color === 'warning' ? 'bg-warning-50 text-warning-700 dark:bg-warning-500/10 dark:text-warning-400' :
            analysis.color === 'primary' ? 'bg-primary-50 text-primary-700 dark:bg-primary-500/10 dark:text-primary-400' :
            'bg-secondary-50 text-secondary-700 dark:bg-secondary-500/10 dark:text-secondary-400'
          }`}>
            {analysis.sentiment}
          </span>
        </div>

        <div className="space-y-4">
          {/* Current Price and Change */}
          <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-secondary-700/50 rounded-lg">
            <div>
              <p className="text-sm text-secondary-600 dark:text-gray-400">Current Price</p>
              <p className="text-lg font-medium text-secondary-900 dark:text-white">
                {price}
              </p>
            </div>
            <div className={`flex items-center ${
              isPositive ? 'text-success-500' : 'text-error-500'
            }`}>
              {isPositive ? (
                <TrendingUp className="w-5 h-5 mr-1" />
              ) : (
                <TrendingDown className="w-5 h-5 mr-1" />
              )}
              <span className="font-medium">
                {isPositive ? '+' : ''}{change24h}%
              </span>
            </div>
          </div>

          {/* AI Prediction */}
          <div>
            <h4 className="text-sm font-medium text-secondary-900 dark:text-white mb-2">
              24h Prediction
            </h4>
            <p className="text-sm text-secondary-600 dark:text-gray-400">
              {analysis.prediction}
            </p>
          </div>

          {/* Key Factors */}
          <div>
            <h4 className="text-sm font-medium text-secondary-900 dark:text-white mb-2">
              Key Factors
            </h4>
            <ul className="space-y-2">
              {analysis.factors.map((factor, index) => (
                <li key={index} className="flex items-center text-sm text-secondary-600 dark:text-gray-400">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary-500 mr-2"></div>
                  {factor}
                </li>
              ))}
            </ul>
          </div>

          {/* Risk Warning */}
          <div className="flex items-start p-3 bg-warning-50 dark:bg-warning-500/10 rounded-lg">
            <AlertTriangle className="w-5 h-5 text-warning-500 mt-0.5 mr-2" />
            <p className="text-sm text-warning-700 dark:text-warning-400">
              AI predictions are based on historical data and market analysis. Always conduct your own research before making investment decisions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AIInsightCard;