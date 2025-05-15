import React, { useState } from 'react';
import { ArrowUpRight, ArrowDownRight, Copy, ExternalLink, Trash2 } from 'lucide-react';
import { Wallet } from '../../types';
import { formatAddress, getCurrencyByNetwork, getNetworkLabel } from '../../lib/utils';
import { useCryptoPrice, getCoinIdBySymbol, formatPrice } from '../../hooks/useCryptoPrice';
import toast from 'react-hot-toast';
import { useWallet } from '../../hooks/useWallet';
import PriceDisplay from '../PriceDisplay';

interface WalletCardProps {
  wallet: Wallet;
  onSend: () => void;
  onReceive: () => void;
  currency?: string;
}

const WalletCard: React.FC<WalletCardProps> = ({ 
  wallet, 
  onSend, 
  onReceive,
  currency = 'inr'
}) => {
  const { disconnectWallet } = useWallet();
  const networkCurrency = getCurrencyByNetwork(wallet.network);
  
  const copyAddress = () => {
    navigator.clipboard.writeText(wallet.address);
    toast.success('Address copied to clipboard');
  };
  
  const openExplorer = () => {
    let url;
    
    switch (wallet.network) {
      case 'eth_sepolia':
        url = `https://sepolia.etherscan.io/address/${wallet.address}`;
        break;
      case 'polygon_mumbai':
        url = `https://mumbai.polygonscan.com/address/${wallet.address}`;
        break;
      case 'solana_devnet':
        url = `https://explorer.solana.com/address/${wallet.address}?cluster=devnet`;
        break;
      default:
        url = '#';
    }
    
    window.open(url, '_blank');
  };

  const getNetworkIcon = () => {
    switch (wallet.network) {
      case 'eth_sepolia':
        return 'https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/ethereum/info/logo.png';
      case 'polygon_mumbai':
        return 'https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/polygon/info/logo.png';
      case 'solana_devnet':
        return 'https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/solana/info/logo.png';
      default:
        return '';
    }
  };

  const handleDisconnect = (e: React.MouseEvent) => {
    e.stopPropagation();
    disconnectWallet(wallet.id);
  };
  
  return (
    <div className="card p-6">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center">
          <img 
            src={getNetworkIcon()} 
            alt={networkCurrency} 
            className="w-8 h-8 mr-3"
          />
          <div>
            <h3 className="text-lg font-medium text-secondary-900 dark:text-white">{networkCurrency} Wallet</h3>
            <p className="text-sm text-secondary-500 dark:text-gray-400">{getNetworkLabel(wallet.network)}</p>
          </div>
        </div>
        <div className="flex space-x-2">
          <button 
            onClick={copyAddress}
            className="p-2 text-secondary-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 rounded-full hover:bg-gray-100 dark:hover:bg-secondary-800"
            aria-label="Copy address"
          >
            <Copy className="w-4 h-4" />
          </button>
          <button 
            onClick={openExplorer}
            className="p-2 text-secondary-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 rounded-full hover:bg-gray-100 dark:hover:bg-secondary-800"
            aria-label="View in explorer"
          >
            <ExternalLink className="w-4 h-4" />
          </button>
          <button 
            onClick={handleDisconnect}
            className="p-2 text-error-500 hover:text-error-600 dark:text-error-400 dark:hover:text-error-300 rounded-full hover:bg-gray-100 dark:hover:bg-secondary-800"
            aria-label="Disconnect wallet"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      <div className="mb-6">
        <div className="flex items-baseline">
          <span className="text-2xl font-bold text-secondary-900 dark:text-white">
            {wallet.balance}
          </span>
          <span className="ml-1 text-lg text-secondary-700 dark:text-gray-300">{networkCurrency}</span>
        </div>
        <div className="mt-1 flex items-center justify-between">
          <span className="text-sm text-secondary-500 dark:text-gray-400">
            {formatAddress(wallet.address)}
          </span>
          <PriceDisplay 
            network={wallet.network}
            amount={wallet.balance}
            currency={currency}
            showChange={true}
            className="text-sm"
          />
        </div>
      </div>
      
      <div className="flex space-x-3">
        <button
          onClick={onSend}
          className="flex-1 btn btn-primary flex items-center justify-center space-x-1"
        >
          <ArrowUpRight className="w-4 h-4" />
          <span>Send</span>
        </button>
        <button
          onClick={onReceive}
          className="flex-1 btn btn-outline flex items-center justify-center space-x-1"
        >
          <ArrowDownRight className="w-4 h-4" />
          <span>Receive</span>
        </button>
      </div>
    </div>
  );
};

export default WalletCard;