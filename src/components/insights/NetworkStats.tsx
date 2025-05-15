import React from 'react';
import { Activity, TrendingUp, Users, Zap } from 'lucide-react';
import { Network } from '../../types';
import { useCurrencyStore } from '../../store/currencyStore';
import { usePriceFeeds } from '../../hooks/usePriceFeeds';

interface NetworkStatsProps {
  network: Network;
}

const NetworkStats: React.FC<NetworkStatsProps> = ({ network }) => {
  const { currency } = useCurrencyStore();
  const { convert } = usePriceFeeds(network);

  // Simulated network statistics
  const stats = {
    totalVolume: Math.random() * 1000000000 + 500000000,
    activeUsers: Math.floor(Math.random() * 100000 + 50000),
    avgTransactionValue: Math.random() * 10000 + 5000,
    tps: Math.floor(Math.random() * 1000 + 500),
  };

  const statCards = [
    {
      title: '24h Volume',
      value: convert(stats.totalVolume.toString(), currency),
      change: '+12.5%',
      icon: <Activity className="w-5 h-5 text-primary-600" />,
    },
    {
      title: 'Active Users',
      value: stats.activeUsers.toLocaleString(),
      change: '+8.2%',
      icon: <Users className="w-5 h-5 text-primary-600" />,
    },
    {
      title: 'Avg Transaction',
      value: convert(stats.avgTransactionValue.toString(), currency),
      change: '-3.1%',
      icon: <TrendingUp className="w-5 h-5 text-primary-600" />,
    },
    {
      title: 'TPS',
      value: stats.tps.toLocaleString(),
      change: '+15.7%',
      icon: <Zap className="w-5 h-5 text-primary-600" />,
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {statCards.map((stat, index) => (
        <div key={index} className="bg-white dark:bg-secondary-800 rounded-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="p-2 bg-primary-50 dark:bg-primary-900/20 rounded-lg">
              {stat.icon}
            </div>
            <span className={`text-sm font-medium ${
              stat.change.startsWith('+') 
                ? 'text-success-500' 
                : 'text-error-500'
            }`}>
              {stat.change}
            </span>
          </div>
          <h3 className="text-sm text-secondary-600 dark:text-gray-400 mb-1">
            {stat.title}
          </h3>
          <p className="text-xl font-semibold text-secondary-900 dark:text-white">
            {stat.value}
          </p>
        </div>
      ))}
    </div>
  );
};

export default NetworkStats;