import React from 'react';
import { Line } from 'react-chartjs-2';
import { Network } from '../../types';
import { useCurrencyStore } from '../../store/currencyStore';
import { usePriceFeeds } from '../../hooks/usePriceFeeds';

interface MarketDepthProps {
  network: Network;
}

const MarketDepth: React.FC<MarketDepthProps> = ({ network }) => {
  const { currency } = useCurrencyStore();
  const { convert } = usePriceFeeds(network);

  // Simulated order book data
  const generateOrderBook = () => {
    const basePrice = 2000;
    const bids: [number, number][] = [];
    const asks: [number, number][] = [];
    let cumBidVolume = 0;
    let cumAskVolume = 0;

    for (let i = 0; i < 100; i++) {
      const bidPrice = basePrice - (i * 2);
      const askPrice = basePrice + (i * 2);
      const bidVolume = Math.random() * 10 + 1;
      const askVolume = Math.random() * 10 + 1;
      
      cumBidVolume += bidVolume;
      cumAskVolume += askVolume;
      
      bids.push([bidPrice, cumBidVolume]);
      asks.push([askPrice, cumAskVolume]);
    }

    return { bids: bids.reverse(), asks };
  };

  const { bids, asks } = generateOrderBook();

  const data = {
    labels: [...bids.map(b => b[0]), ...asks.map(a => a[0])],
    datasets: [
      {
        label: 'Bids',
        data: bids.map(b => ({
          x: parseFloat(convert(b[0].toString(), currency).replace(/[^0-9.]/g, '')),
          y: b[1]
        })),
        borderColor: 'rgba(16, 185, 129, 1)',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        fill: true,
        tension: 0.4,
      },
      {
        label: 'Asks',
        data: asks.map(a => ({
          x: parseFloat(convert(a[0].toString(), currency).replace(/[^0-9.]/g, '')),
          y: a[1]
        })),
        borderColor: 'rgba(239, 68, 68, 1)',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        fill: true,
        tension: 0.4,
      }
    ]
  };

  const options = {
    responsive: true,
    interaction: {
      intersect: false,
      mode: 'index' as const,
    },
    plugins: {
      legend: {
        position: 'top' as const,
      },
      tooltip: {
        callbacks: {
          label: (context: any) => {
            const label = context.dataset.label || '';
            const price = convert(context.parsed.x.toString(), currency);
            const volume = context.parsed.y.toFixed(2);
            return `${label}: ${price} (${volume} ETH)`;
          }
        }
      }
    },
    scales: {
      x: {
        title: {
          display: true,
          text: 'Price',
        },
        ticks: {
          callback: (value: number) => convert(value.toString(), currency)
        }
      },
      y: {
        title: {
          display: true,
          text: 'Cumulative Volume (ETH)',
        }
      }
    }
  };

  return (
    <div className="p-6 bg-white dark:bg-secondary-800 rounded-lg">
      <h3 className="text-lg font-medium text-secondary-900 dark:text-white mb-4">
        Market Depth
      </h3>
      <div className="h-[400px]">
        <Line data={data} options={options} />
      </div>
      <div className="mt-4 text-sm text-secondary-600 dark:text-gray-400">
        <p>
          Market depth shows the cumulative volume of buy (green) and sell (red) orders at different price levels.
          A deeper market generally indicates better liquidity and price stability.
        </p>
      </div>
    </div>
  );
};

export default MarketDepth;