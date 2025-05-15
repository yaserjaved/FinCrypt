import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from 'chart.js';
import { useCurrencyStore } from '../../store/currencyStore';
import { usePriceFeeds } from '../../hooks/usePriceFeeds';
import { Network } from '../../types';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface TradingVolumeProps {
  network: Network;
}

const TradingVolume: React.FC<TradingVolumeProps> = ({ network }) => {
  const { currency } = useCurrencyStore();
  const { convert } = usePriceFeeds(network);

  // Simulated trading volume data
  const volumeData = [
    { time: '00:00', volume: 1200000 },
    { time: '04:00', volume: 1500000 },
    { time: '08:00', volume: 2100000 },
    { time: '12:00', volume: 1800000 },
    { time: '16:00', volume: 2500000 },
    { time: '20:00', volume: 2000000 },
  ];

  const data = {
    labels: volumeData.map(d => d.time),
    datasets: [
      {
        label: '24h Trading Volume',
        data: volumeData.map(d => parseFloat(convert(d.volume.toString(), currency).replace(/[^0-9.]/g, ''))),
        backgroundColor: 'rgba(99, 102, 241, 0.5)',
        borderColor: 'rgba(99, 102, 241, 1)',
        borderWidth: 1,
        borderRadius: 4,
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (context: any) => {
            return `Volume: ${convert(context.raw.toString(), currency)}`;
          }
        }
      }
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (value: number) => convert(value.toString(), currency)
        }
      }
    }
  };

  return (
    <div className="p-6 bg-white dark:bg-secondary-800 rounded-lg">
      <h3 className="text-lg font-medium text-secondary-900 dark:text-white mb-4">
        24h Trading Volume
      </h3>
      <div className="h-64">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
};

export default TradingVolume;