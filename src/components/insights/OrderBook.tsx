import React from 'react';
import { Network } from '../../types';
import { useCurrencyStore } from '../../store/currencyStore';
import { usePriceFeeds } from '../../hooks/usePriceFeeds';

interface OrderBookProps {
  network: Network;
}

const OrderBook: React.FC<OrderBookProps> = ({ network }) => {
  const { currency } = useCurrencyStore();
  const { convert } = usePriceFeeds(network);

  // Simulated order book data
  const generateOrders = () => {
    const basePrice = 2000;
    const bids = Array.from({ length: 10 }, (_, i) => ({
      price: basePrice - (i * 2),
      amount: Math.random() * 10 + 1,
      total: 0,
    }));
    
    const asks = Array.from({ length: 10 }, (_, i) => ({
      price: basePrice + (i * 2),
      amount: Math.random() * 10 + 1,
      total: 0,
    }));

    // Calculate cumulative totals
    let cumBidTotal = 0;
    let cumAskTotal = 0;
    
    bids.forEach(bid => {
      cumBidTotal += bid.amount;
      bid.total = cumBidTotal;
    });
    
    asks.forEach(ask => {
      cumAskTotal += ask.amount;
      ask.total = cumAskTotal;
    });

    return { bids, asks };
  };

  const { bids, asks } = generateOrders();

  return (
    <div className="p-6 bg-white dark:bg-secondary-800 rounded-lg">
      <h3 className="text-lg font-medium text-secondary-900 dark:text-white mb-4">
        Order Book
      </h3>
      
      <div className="grid grid-cols-2 gap-4">
        {/* Bids */}
        <div>
          <div className="grid grid-cols-3 gap-2 mb-2 text-sm font-medium text-secondary-600 dark:text-gray-400">
            <div>Price</div>
            <div className="text-right">Amount</div>
            <div className="text-right">Total</div>
          </div>
          <div className="space-y-1">
            {bids.map((bid, index) => (
              <div 
                key={index}
                className="grid grid-cols-3 gap-2 text-sm relative overflow-hidden"
                style={{
                  background: `linear-gradient(to left, rgba(16, 185, 129, 0.1) ${(bid.total / bids[bids.length - 1].total) * 100}%, transparent 0%)`
                }}
              >
                <div className="text-success-500 font-medium">
                  {convert(bid.price.toString(), currency)}
                </div>
                <div className="text-right text-secondary-900 dark:text-white">
                  {bid.amount.toFixed(4)}
                </div>
                <div className="text-right text-secondary-600 dark:text-gray-400">
                  {bid.total.toFixed(4)}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Asks */}
        <div>
          <div className="grid grid-cols-3 gap-2 mb-2 text-sm font-medium text-secondary-600 dark:text-gray-400">
            <div>Price</div>
            <div className="text-right">Amount</div>
            <div className="text-right">Total</div>
          </div>
          <div className="space-y-1">
            {asks.map((ask, index) => (
              <div 
                key={index}
                className="grid grid-cols-3 gap-2 text-sm relative overflow-hidden"
                style={{
                  background: `linear-gradient(to right, rgba(239, 68, 68, 0.1) ${(ask.total / asks[asks.length - 1].total) * 100}%, transparent 0%)`
                }}
              >
                <div className="text-error-500 font-medium">
                  {convert(ask.price.toString(), currency)}
                </div>
                <div className="text-right text-secondary-900 dark:text-white">
                  {ask.amount.toFixed(4)}
                </div>
                <div className="text-right text-secondary-600 dark:text-gray-400">
                  {ask.total.toFixed(4)}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-4 text-sm text-secondary-600 dark:text-gray-400">
        <p>
          The order book shows pending buy (green) and sell (red) orders. The depth indicates market liquidity at different price levels.
        </p>
      </div>
    </div>
  );
};

export default OrderBook;