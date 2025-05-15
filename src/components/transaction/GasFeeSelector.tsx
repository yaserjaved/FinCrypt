import React, { useState, useEffect } from 'react';
import { Zap, Clock, AlertTriangle } from 'lucide-react';
import { Network } from '../../types';
import { useCryptoPrice, getCoinIdBySymbol, formatPrice } from '../../hooks/useCryptoPrice';
import { getCurrencyByNetwork } from '../../lib/utils';
import { useWalletStore } from '../../store/walletStore';
import { Decimal } from 'decimal.js';

interface GasFeeSelectorProps {
  selectedSpeed: string;
  onSelect: (speed: string) => void;
  network: Network;
  amount?: string;
  maxAmount?: string;
  onMaxAmountChange?: (maxAmount: string) => void;
}

const GasFeeSelector: React.FC<GasFeeSelectorProps> = ({ 
  selectedSpeed, 
  onSelect, 
  network,
  amount,
  maxAmount,
  onMaxAmountChange
}) => {
  const [baseGasPrice, setBaseGasPrice] = useState<number>(0);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());
  const currency = getCurrencyByNetwork(network);
  const { estimateGasFee } = useWalletStore();
  
  const { prices } = useCryptoPrice(
    [getCoinIdBySymbol(currency)],
    ['usd']
  );

  // Simulate real-time gas price updates
  useEffect(() => {
    const updateGasPrice = () => {
      // Simulate network congestion by varying base gas price
      const congestionFactor = 0.8 + Math.random() * 0.4; // Random factor between 0.8 and 1.2
      const newBasePrice = network.includes('eth') 
        ? 30 * congestionFactor 
        : network.includes('polygon')
          ? 100 * congestionFactor
          : 1 * congestionFactor;
      
      setBaseGasPrice(Math.round(newBasePrice));
      setLastUpdate(new Date());
    };

    updateGasPrice();
    const interval = setInterval(updateGasPrice, 15000); // Update every 15 seconds

    return () => clearInterval(interval);
  }, [network]);

  const getGasOptions = () => {
    const getTime = (speed: string) => {
      switch (speed) {
        case 'slow':
          return '30-60 sec';
        case 'normal':
          return '15-30 sec';
        case 'fast':
          return '5-15 sec';
        default:
          return '15-30 sec';
      }
    };

    const getMultiplier = (speed: string) => {
      switch (speed) {
        case 'slow':
          return 1;
        case 'normal':
          return 1.5;
        case 'fast':
          return 2;
        default:
          return 1.5;
      }
    };

    const calculateFeeInCrypto = (speed: string) => {
      const fee = estimateGasFee(network, speed);
      return fee.toFixed(6);
    };

    const calculateFeeInUSD = (feeInCrypto: string) => {
      if (!prices) return null;
      const coinId = getCoinIdBySymbol(currency);
      const price = prices[coinId]?.usd;
      if (!price) return null;
      return (parseFloat(feeInCrypto) * price).toFixed(2);
    };

    return ['slow', 'normal', 'fast'].map(speed => {
      const multiplier = getMultiplier(speed);
      const gasPrice = Math.round(baseGasPrice * multiplier);
      const feeInCrypto = calculateFeeInCrypto(speed);
      const feeInUSD = calculateFeeInUSD(feeInCrypto);

      return {
        label: speed.charAt(0).toUpperCase() + speed.slice(1),
        speed,
        gasPrice: `${gasPrice} Gwei`,
        fee: `${feeInCrypto} ${currency}`,
        feeUSD: feeInUSD ? `$${feeInUSD}` : null,
        time: getTime(speed)
      };
    });
  };

  const gasOptions = getGasOptions();
  const timeSinceUpdate = Math.round((new Date().getTime() - lastUpdate.getTime()) / 1000);

  const handleSpeedSelect = (speed: string) => {
    onSelect(speed);
    if (onMaxAmountChange) {
      const gasFee = estimateGasFee(network, speed);
      if (maxAmount) {
        const newMaxAmount = new Decimal(maxAmount).minus(gasFee).toFixed(8);
        onMaxAmountChange(newMaxAmount);
      }
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <label className="label flex items-center">
          <span>Gas Fee</span>
          <div className="ml-2 px-2 py-1 bg-primary-50 dark:bg-primary-900/20 rounded text-xs text-primary-700 dark:text-primary-400">
            Network Fee
          </div>
        </label>
        <div className="flex items-center text-xs text-secondary-500 dark:text-gray-400">
          <Clock className="w-4 h-4 mr-1" />
          Updated {timeSinceUpdate}s ago
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {gasOptions.map((option) => (
          <button
            key={option.speed}
            type="button"
            className={`p-4 rounded-lg border transition-all ${
              selectedSpeed === option.speed
                ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 ring-2 ring-primary-500/20'
                : 'border-gray-200 dark:border-secondary-700 hover:border-primary-500 dark:hover:border-primary-500'
            }`}
            onClick={() => handleSpeedSelect(option.speed)}
          >
            <div className="flex items-center justify-center mb-3">
              <Zap className={`w-5 h-5 ${
                selectedSpeed === option.speed
                  ? 'text-primary-500'
                  : 'text-secondary-400 dark:text-gray-500'
              }`} />
            </div>
            <div className="text-sm font-medium text-secondary-900 dark:text-white mb-1">
              {option.label}
            </div>
            <div className="space-y-1">
              <div className="text-xs font-medium text-secondary-900 dark:text-white">
                {option.gasPrice}
              </div>
              <div className="text-xs text-secondary-500 dark:text-gray-400">
                ≈ {option.fee}
              </div>
              {option.feeUSD && (
                <div className="text-xs text-secondary-500 dark:text-gray-400">
                  ≈ {option.feeUSD}
                </div>
              )}
              <div className="text-xs text-secondary-500 dark:text-gray-400 flex items-center">
                <Clock className="w-3 h-3 mr-1" />
                {option.time}
              </div>
            </div>
          </button>
        ))}
      </div>

      {amount && (
        <div className="mt-4 p-3 rounded-md bg-warning-50 dark:bg-warning-500/10 text-warning-700 dark:text-warning-400 flex items-start text-sm">
          <AlertTriangle className="w-5 h-5 mr-2 flex-shrink-0" />
          <div>
            <p className="font-medium">Transaction Cost</p>
            <p className="mt-1">
              The total cost will include the transaction amount ({amount} {currency}) plus the selected gas fee.
              {maxAmount && (
                <span className="block mt-1">
                  Maximum amount you can send: {maxAmount} {currency}
                </span>
              )}
            </p>
          </div>
        </div>
      )}
    </div>
  );
};

export default GasFeeSelector;