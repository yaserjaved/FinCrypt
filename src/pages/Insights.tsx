import React, { useState } from 'react';
import { TrendingUp, AlertTriangle, Brain, Shield, Activity } from 'lucide-react';
import PriceChart from '../components/insights/PriceChart';
import ExchangeRateCard from '../components/insights/ExchangeRateCard';
import FraudAlertCard from '../components/insights/FraudAlertCard';
import MarketSentiment from '../components/insights/MarketSentiment';
import NetworkStats from '../components/insights/NetworkStats';
import MarketDepth from '../components/insights/MarketDepth';
import OrderBook from '../components/insights/OrderBook';
import VolumeAnalysis from '../components/insights/VolumeAnalysis';
import TradingVolume from '../components/insights/TradingVolume';
import { mockExchangeRatePredictions, mockFraudAlerts } from '../lib/mockData';
import { Network, RiskLevel } from '../types';
import { useWallet } from '../hooks/useWallet';

const Insights: React.FC = () => {
  const [selectedCurrency, setSelectedCurrency] = useState('ETH');
  const [selectedPeriod, setSelectedPeriod] = useState<7 | 14 | 30 | 90>(30);
  const { transactions } = useWallet();
  
  const periods = [
    { value: 7, label: '7D' },
    { value: 14, label: '14D' },
    { value: 30, label: '30D' },
    { value: 90, label: '90D' },
  ];

  // AI Risk Score calculation (demo)
  const calculateRiskScore = () => {
    const recentTransactions = transactions.slice(0, 10);
    let riskScore = 0;

    // Demo risk factors
    const unusualAmounts = recentTransactions.filter(tx => parseFloat(tx.amount) > 10).length;
    const rapidTransactions = recentTransactions.filter((tx, i, arr) => {
      if (i === 0) return false;
      const timeDiff = tx.timestamp.getTime() - arr[i-1].timestamp.getTime();
      return timeDiff < 300000; // 5 minutes
    }).length;
    const newAddresses = new Set(recentTransactions.map(tx => tx.toAddress)).size;

    riskScore += (unusualAmounts * 10);
    riskScore += (rapidTransactions * 15);
    riskScore += (newAddresses * 5);

    return Math.min(Math.max(riskScore, 0), 100);
  };

  const riskScore = calculateRiskScore();
  const getRiskLevel = (score: number) => {
    if (score < 30) return { level: 'Low', color: 'success' };
    if (score < 70) return { level: 'Medium', color: 'warning' };
    return { level: 'High', color: 'error' };
  };

  const risk = getRiskLevel(riskScore);

  // AI Market Sentiment Analysis (demo)
  const marketSentiment = {
    eth: {
      sentiment: 'Bullish',
      confidence: Math.random() * 20 + 80, // 80-100%
      factors: [
        'Increased institutional adoption',
        'Growing DeFi ecosystem',
        'Technical indicators showing strong support'
      ]
    },
    market: {
      overall: 'Positive',
      volatility: 'Moderate',
      trend: 'Upward'
    }
  };
  
  return (
    <div className="bg-gray-50 dark:bg-secondary-900 min-h-[calc(100vh-64px)]">
      <div className="container-custom py-8">
        <div className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">
            AI Market Insights
          </h1>
          <div className="flex items-center space-x-2">
            <span className="text-xs px-2 py-1 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 rounded-full">
              Live Updates
            </span>
          </div>
        </div>

        {/* Network Statistics */}
        <div className="mb-6">
          <NetworkStats network={Network.ETH_SEPOLIA} />
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Market Sentiment Analysis */}
            <section>
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h2 className="text-xl font-semibold text-secondary-900 dark:text-white flex items-center">
                    <Brain className="w-6 h-6 mr-2 text-primary-600" />
                    Market Analysis
                  </h2>
                  <p className="text-sm text-secondary-600 dark:text-gray-400">
                    AI-powered market insights and predictions
                  </p>
                </div>
              </div>

              <MarketSentiment sentiment={marketSentiment} />
            </section>
            
            {/* Price Chart */}
            <section className="card p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-secondary-900 dark:text-white flex items-center">
                  <TrendingUp className="w-6 h-6 mr-2 text-primary-600" />
                  Price Analysis
                </h2>
                <div className="flex">
                  <select
                    value={selectedCurrency}
                    onChange={(e) => setSelectedCurrency(e.target.value)}
                    className="mr-2 px-3 py-1.5 rounded-md border border-gray-300 dark:border-secondary-700 bg-white dark:bg-secondary-800 text-secondary-900 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                  >
                    <option value="ETH">ETH</option>
                    <option value="SOL">SOL</option>
                    <option value="MATIC">MATIC</option>
                  </select>
                  <div className="flex rounded-md overflow-hidden border border-gray-300 dark:border-secondary-700">
                    {periods.map((period) => (
                      <button
                        key={period.value}
                        onClick={() => setSelectedPeriod(period.value as 7 | 14 | 30 | 90)}
                        className={`px-3 py-1.5 text-sm ${
                          selectedPeriod === period.value
                            ? 'bg-primary-600 text-white'
                            : 'bg-white dark:bg-secondary-800 text-secondary-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-secondary-700'
                        }`}
                      >
                        {period.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
              
              <PriceChart currency={selectedCurrency} period={selectedPeriod} />
            </section>

            {/* Market Depth and Order Book */}
            <div className="grid grid-cols-1 gap-6">
              <MarketDepth network={Network.ETH_SEPOLIA} />
              <OrderBook network={Network.ETH_SEPOLIA} />
            </div>

            {/* Volume Analysis */}
            <div className="grid grid-cols-1 gap-6">
              <VolumeAnalysis network={Network.ETH_SEPOLIA} />
              <TradingVolume network={Network.ETH_SEPOLIA} />
            </div>
            
            {/* Exchange Rate Predictions */}
            <section>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-secondary-900 dark:text-white flex items-center">
                  <Activity className="w-6 h-6 mr-2 text-primary-600" />
                  Exchange Rate Forecasts
                </h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {mockExchangeRatePredictions.map((prediction) => (
                  <ExchangeRateCard 
                    key={prediction.id} 
                    prediction={prediction} 
                  />
                ))}
              </div>
            </section>
          </div>
          
          {/* Sidebar */}
          <div className="space-y-6">
            {/* AI Protection Status */}
            <section className="card p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-secondary-900 dark:text-white flex items-center">
                  <Shield className="w-5 h-5 mr-2 text-primary-600" />
                  AI Protection
                </h2>
                <div className="flex items-center">
                  <div className="w-2 h-2 bg-success-500 rounded-full animate-pulse mr-2"></div>
                  <span className="text-sm text-success-700 dark:text-success-400">Active</span>
                </div>
              </div>

              {/* Risk Score */}
              <div className="mb-6">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-secondary-600 dark:text-gray-400">Risk Score</span>
                  <span className={`text-sm font-medium text-${risk.color}-700 dark:text-${risk.color}-400`}>
                    {risk.level} Risk
                  </span>
                </div>
                <div className="h-2 bg-gray-200 dark:bg-secondary-700 rounded-full overflow-hidden">
                  <div 
                    className={`h-full bg-${risk.color}-500 rounded-full transition-all duration-500`}
                    style={{ width: `${riskScore}%` }}
                  ></div>
                </div>
                <p className="text-sm text-secondary-500 dark:text-gray-400 mt-2">
                  Based on your recent transaction patterns and network activity
                </p>
              </div>

              {/* Protection Features */}
              <div className="space-y-4">
                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-secondary-800 rounded-lg">
                  <div className="flex items-center">
                    <Shield className="w-5 h-5 text-primary-600 mr-2" />
                    <span className="text-sm text-secondary-900 dark:text-white">Fraud Detection</span>
                  </div>
                  <span className="text-xs bg-success-50 text-success-700 dark:bg-success-500/10 dark:text-success-400 px-2 py-1 rounded-full">
                    Active
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-secondary-800 rounded-lg">
                  <div className="flex items-center">
                    <Activity className="w-5 h-5 text-primary-600 mr-2" />
                    <span className="text-sm text-secondary-900 dark:text-white">Transaction Monitoring</span>
                  </div>
                  <span className="text-xs bg-success-50 text-success-700 dark:bg-success-500/10 dark:text-success-400 px-2 py-1 rounded-full">
                    Active
                  </span>
                </div>
                <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-secondary-800 rounded-lg">
                  <div className="flex items-center">
                    <Brain className="w-5 h-5 text-primary-600 mr-2" />
                    <span className="text-sm text-secondary-900 dark:text-white">AI Risk Analysis</span>
                  </div>
                  <span className="text-xs bg-success-50 text-success-700 dark:bg-success-500/10 dark:text-success-400 px-2 py-1 rounded-full">
                    Active
                  </span>
                </div>
              </div>
            </section>
            
            {/* Fraud Alerts */}
            <section>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-secondary-900 dark:text-white flex items-center">
                  <AlertTriangle className="w-5 h-5 mr-2 text-warning-500" />
                  Fraud Alerts
                </h2>
              </div>
              
              {mockFraudAlerts.length > 0 ? (
                <div className="space-y-3">
                  {mockFraudAlerts.map((alert) => (
                    <FraudAlertCard key={alert.id} alert={alert} />
                  ))}
                </div>
              ) : (
                <div className="card p-6 text-center">
                  <Shield className="w-12 h-12 text-success-500 mx-auto mb-4" />
                  <p className="text-secondary-600 dark:text-gray-400">
                    No fraud alerts at this time
                  </p>
                </div>
              )}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Insights;