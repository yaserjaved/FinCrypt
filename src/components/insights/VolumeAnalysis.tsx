import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Network } from '../../types';
import { useCurrencyStore } from '../../store/currencyStore';
import { usePriceFeeds } from '../../hooks/usePriceFeeds';

interface VolumeAnalysisProps {
  network: Network;
}

const VolumeAnalysis: React.FC<VolumeAnalysisProps> = ({ network }) => {
  const { currency } = useCurrencyStore();
  const { convert } = usePriceFeeds(network);

  // Simulated hourly volume data
  const hourlyData = Array.from({ length: 24 }, (_, i) => ({
    hour: `${i.toString().padStart(2, '0')}:00`,
    volume: Math.random() * 1000000 + 500000,
    transactions: Math.floor(Math.random() * 1000 + 500)
  }));

  const data = {
    labels: hourlyData.map(d => d.hour),
    datasets: [
      {
        label: 'Trading Volume',
        data: hourlyData.map(d => parseFloat(convert(d.volume.toString(), currency).replace(/[^0-9.]/g, ''))),
        backgroundColor: 'rgba(99, 102, 241, 0.5)',
        borderColor: 'rgba(99, 102, 241, 1)',
        borderWidth: 1,
        borderRadius: 4,
        yAxisID: 'y',
      },
      {
        label: 'Number of Transactions',
        data: hourlyData.map(d => d.transactions),
        type: 'line' as const,
        borderColor: 'rgba(16, 185, 129, 1)',
        borderWidth: 2,
        pointRadius: 0,
        tension: 0.4,
        yAxisID: 'y1',
      }
    ]
  };

  const options = {
    responsive: true,
    interaction: {
      mode: 'index' as const,
      intersect: false,
    },
    plugins: {
      legend: {
        position: 'top' as const,
        labels: {
          usePointStyle: true,
        },
      },
      tooltip: {
        callbacks: {
          label: (context: any) => {
            if (context.datasetIndex === 0) {
              return `Volume: ${convert(context.raw.toString(), currency)}`;
            }
            return `Transactions: ${context.raw}`;
          }
        }
      }
    },
    scales: {
      y: {
        type: 'linear' as const,
        display: true,
        position: 'left' as const,
        ticks: {
          callback: (value: number) => convert(value.toString(), currency)
        }
      },
      y1: {
        type: 'linear' as const,
        display: true,
        position: 'right' as const,
        grid: {
          drawOnChartArea: false,
        },
      }
    }
  };

  return (
    <div className="p-6 bg-white dark:bg-secondary-800 rounded-lg">
      <h3 className="text-lg font-medium text-secondary-900 dark:text-white mb-4">
        24h Volume Analysis
      </h3>
      <div className="h-[400px]">
        <Bar data={data} options={options} />
      </div>
    </div>
  );
};

export default VolumeAnalysis;