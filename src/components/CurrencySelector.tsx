import React from 'react';
import { Globe } from 'lucide-react';

interface CurrencySelectorProps {
  selectedCurrency: string;
  onCurrencyChange: (currency: string) => void;
  className?: string;
}

const CurrencySelector: React.FC<CurrencySelectorProps> = ({
  selectedCurrency,
  onCurrencyChange,
  className = '',
}) => {
  const currencies = [
    { code: 'inr', symbol: '₹', name: 'INR' },
    { code: 'usd', symbol: '$', name: 'USD' },
    { code: 'eur', symbol: '€', name: 'EUR' },
    { code: 'gbp', symbol: '£', name: 'GBP' },
    { code: 'jpy', symbol: '¥', name: 'JPY' },
  ];

  return (
    <div className={`flex items-center space-x-2 ${className}`}>
      <Globe className="w-4 h-4 text-secondary-500 dark:text-gray-400" />
      <select
        value={selectedCurrency}
        onChange={(e) => onCurrencyChange(e.target.value)}
        className="text-sm bg-transparent border-none text-secondary-700 dark:text-gray-300 focus:ring-0 cursor-pointer"
      >
        {currencies.map((currency) => (
          <option key={currency.code} value={currency.code}>
            {currency.symbol} {currency.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default CurrencySelector;