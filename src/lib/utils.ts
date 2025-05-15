import { Network, Transaction, TransactionType, WalletType } from '../types';
import { currencyLogos, networkNames } from './mockData';

export const formatAddress = (address: string): string => {
  if (!address) return '';
  return `${address.slice(0, 6)}...${address.slice(-4)}`;
};

export const formatAmount = (amount: string | number, decimals = 4): string => {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount;
  return num.toFixed(decimals);
};

export const formatTimestamp = (timestamp: Date): string => {
  return new Date(timestamp).toLocaleString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const getTransactionTypeLabel = (type: TransactionType): string => {
  return type === TransactionType.SEND ? 'Sent' : 'Received';
};

export const getNetworkLabel = (network: Network): string => {
  return networkNames[network] || network;
};

export const getCurrencyByNetwork = (network: Network): string => {
  switch (network) {
    case Network.ETH_SEPOLIA:
      return 'ETH';
    case Network.POLYGON_MUMBAI:
      return 'MATIC';
    case Network.SOLANA_DEVNET:
      return 'SOL';
    default:
      return 'Unknown';
  }
};

export const getCurrencyLogo = (currency: string): string => {
  return currencyLogos[currency] || 'help-circle';
};

export const getWalletTypeLabel = (type: WalletType): string => {
  switch (type) {
    case WalletType.ETHEREUM:
      return 'Ethereum';
    case WalletType.SOLANA:
      return 'Solana';
    default:
      return 'Unknown';
  }
};

export const calculateTotalBalance = (transactions: Transaction[]): number => {
  return transactions.reduce((total, tx) => {
    const amount = parseFloat(tx.amount);
    if (tx.type === TransactionType.RECEIVE) {
      return total + amount;
    } else {
      return total - amount;
    }
  }, 0);
};

export const groupTransactionsByDate = (transactions: Transaction[]) => {
  const grouped = transactions.reduce((acc, transaction) => {
    const date = new Date(transaction.timestamp).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
    
    if (!acc[date]) {
      acc[date] = [];
    }
    
    acc[date].push(transaction);
    return acc;
  }, {} as Record<string, Transaction[]>);
  
  // Sort each group by timestamp (newest first)
  Object.keys(grouped).forEach((date) => {
    grouped[date].sort((a, b) => 
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    );
  });
  
  return grouped;
};

export const getTransactionStatus = (status: string): {
  color: string;
  label: string;
} => {
  switch (status) {
    case 'confirmed':
      return { color: 'text-success-500', label: 'Confirmed' };
    case 'pending':
      return { color: 'text-warning-500', label: 'Pending' };
    case 'failed':
      return { color: 'text-error-500', label: 'Failed' };
    default:
      return { color: 'text-gray-500', label: 'Unknown' };
  }
};

export const delay = (ms: number): Promise<void> => 
  new Promise(resolve => setTimeout(resolve, ms));

export const setLocalStorageItem = (key: string, value: unknown): void => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Error setting localStorage item ${key}:`, error);
  }
};

export const getLocalStorageItem = <T>(key: string, defaultValue: T): T => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : defaultValue;
  } catch (error) {
    console.error(`Error getting localStorage item ${key}:`, error);
    return defaultValue;
  }
};

export const formatCurrency = (value: number, currency = 'USD'): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency,
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
};