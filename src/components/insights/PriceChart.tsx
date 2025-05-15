import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  ChartOptions
} from 'chart.js';
import { Line } from 'react-chartjs-2';
import { generatePriceHistory } from '../../lib/mockData';
import { useCurrencyStore } from '../../store/currencyStore';
import { usePriceFeeds } from '../../hooks/usePriceFeeds';
import { Network } from '../../types';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
);

interface PriceChartProps {
  currency: string;
  period: 7 | 14 | 30 | 90;
}

const PriceChart: React.FC<PriceChartProps> = ({ currency, period }) => {
  const { currency: selectedCurrency } = useCurrencyStore();
  const { convert } = usePriceFeeds(Network.ETH_SEPOLIA);
  const priceData = generatePriceHistory(currency, period);
  
  const data = {
    labels: priceData.map(d => d.date),
    datasets: [
      {
        label: `${currency} Price`,
        data: priceData.map(d => parseFloat(convert(d.price.toString(), selectedCurrency).replace(/[^0-9.]/g, ''))),
        borderColor: '#6366f1',
        backgroundColor: 'rgba(99, 102, 241, 0.1)',
        borderWidth: 2,
        pointRadius: 1,
        pointHoverRadius: 5,
        tension: 0.3,
        fill: true,
      },
    ],
  };
  
  const options: ChartOptions<'line'> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: 'rgba(15, 23, 42, 0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        titleFont: {
          size: 14,
          weight: 'bold',
        },
        bodyFont: {
          size: 12,
        },
        padding: 12,
        cornerRadius: 8,
        displayColors: false,
        callbacks: {
          label: (context) => {
            return `${currency}: ${convert(context.parsed.y.toString(), selectedCurrency)}`;
          },
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          maxTicksLimit: 7,
          font: {
            size: 10,
          },
        },
      },
      y: {
        grid: {
          color: 'rgba(156, 163, 175, 0.1)',
        },
        ticks: {
          font: {
            size: 10,
          },
          callback: (value) => convert(value.toString(), selectedCurrency),
        },
      },
    },
    interaction: {
      mode: 'index',
      intersect: false,
    },
    elements: {
      line: {
        tension: 0.4,
      },
    },
  };
  
  return (
    <div className="h-[300px]">
      <Line data={data} options={options} />
    </div>
  );
};

export default PriceChart;