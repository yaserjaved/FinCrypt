import {
  ExchangeRatePrediction,
  FraudAlert,
  Network,
  RiskLevel,
  Transaction,
  TransactionStatus,
  TransactionType,
  User,
  Wallet,
  WalletType
} from '../types';

// Demo accounts
export const demoAccounts = [
  {
    email: 'alice@demo.com',
    password: 'password',
    name: 'Alice Johnson',
    id: 'alice-id'
  },
  {
    email: 'bob@demo.com',
    password: 'password',
    name: 'Bob Smith',
    id: 'bob-id'
  },
  {
    email: 'carol@demo.com',
    password: 'password',
    name: 'Carol Williams',
    id: 'carol-id'
  },
  {
    email: 'dave@demo.com',
    password: 'password',
    name: 'Dave Brown',
    id: 'dave-id'
  },
  {
    email: 'eve@demo.com',
    password: 'password',
    name: 'Eve Davis',
    id: 'eve-id'
  }
];

// Mock users
export const mockUsers: User[] = [
  {
    id: '1',
    email: 'demo@fincrypt.com',
    name: 'Demo User',
    wallets: [],
    createdAt: new Date('2023-01-15')
  }
];

// Mock wallets
export const mockWallets: Wallet[] = [
  {
    id: '1',
    address: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
    type: WalletType.ETHEREUM,
    balance: '1.45',
    network: Network.ETH_SEPOLIA,
    userId: '1'
  },
  {
    id: '2',
    address: '8zH1jHgTVJyQNKnKdzNLLGWxeM32E9Co67L7PYcvJ9rn',
    type: WalletType.SOLANA,
    balance: '12.78',
    network: Network.SOLANA_DEVNET,
    userId: '1'
  }
];

// Assign wallets to user
mockUsers[0].wallets = mockWallets;

// Mock transactions
export const mockTransactions: Transaction[] = [
  {
    id: '1',
    amount: '0.05',
    fromAddress: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
    toAddress: '0x3aB9b13D2F3B6973835f181e979d56B2Fe2E5a6F',
    type: TransactionType.SEND,
    network: Network.ETH_SEPOLIA,
    timestamp: new Date('2023-05-10T14:32:10'),
    status: TransactionStatus.CONFIRMED,
    hash: '0xb5c8bd9430b6cc87a0e2fe110ece6bf527fa4f170a4bc8cd032f768fc5219838',
    walletId: '1',
    confirmations: 12
  },
  {
    id: '2',
    amount: '0.1',
    fromAddress: '0x5B38Da6a701c568545dCfcB03FcB875f56beddC4',
    toAddress: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
    type: TransactionType.RECEIVE,
    network: Network.ETH_SEPOLIA,
    timestamp: new Date('2023-05-12T09:15:22'),
    status: TransactionStatus.CONFIRMED,
    hash: '0x98a5b9b927583d7fc2eaa9dd63ae738700c17e0991c0b272cbd66e72a7288aaa',
    walletId: '1',
    confirmations: 8
  },
  {
    id: '3',
    amount: '2.5',
    fromAddress: '8zH1jHgTVJyQNKnKdzNLLGWxeM32E9Co67L7PYcvJ9rn',
    toAddress: 'BBBBBiadL878c8DR1vQ4trVo1dQSnWMCWGzUuT9NuBVf',
    type: TransactionType.SEND,
    network: Network.SOLANA_DEVNET,
    timestamp: new Date('2023-05-15T16:45:33'),
    status: TransactionStatus.CONFIRMED,
    hash: '4rw42xzA2BkH6vjKqTDgBqx6grZrPKRrxkZca9pKBDTRLXEnB9G9BmgZfU3HvVS7GzaawTW92mZF1jKrJrKyPKM6',
    walletId: '2',
    confirmations: 6
  },
  {
    id: '4',
    amount: '0.02',
    fromAddress: '0x742d35Cc6634C0532925a3b844Bc454e4438f44e',
    toAddress: '0x6Bcd3a50aF1aD9359A21Eec27855bA89E4208B93',
    type: TransactionType.SEND,
    network: Network.ETH_SEPOLIA,
    timestamp: new Date('2023-05-18T11:22:45'),
    status: TransactionStatus.PENDING,
    hash: '0x66d7c5983ebb78493a97c11a573dd7c716ee8923f43f39fc38f8a5741a8e6b6b',
    walletId: '1',
    confirmations: 0
  }
];

// Mock fraud alerts
export const mockFraudAlerts: FraudAlert[] = [
  {
    id: '1',
    transactionId: '4',
    riskLevel: RiskLevel.MEDIUM,
    reason: 'Unusual transaction amount compared to your history',
    timestamp: new Date('2023-05-18T11:23:15')
  },
  {
    id: '2',
    transactionId: '3',
    riskLevel: RiskLevel.LOW,
    reason: 'Unfamiliar receiving address',
    timestamp: new Date('2023-05-15T16:46:10')
  }
];

// Mock exchange rate predictions
export const mockExchangeRatePredictions: ExchangeRatePrediction[] = [
  {
    id: '1',
    fromCurrency: 'ETH',
    toCurrency: 'USD',
    currentRate: 2253.18,
    predictedRate24h: 2275.42,
    predictedRate7d: 2350.91,
    predictedRate30d: 2412.65,
    confidence: 0.85,
    timestamp: new Date(),
    network: Network.ETH_SEPOLIA
  },
  {
    id: '2',
    fromCurrency: 'SOL',
    toCurrency: 'USD',
    currentRate: 106.72,
    predictedRate24h: 109.45,
    predictedRate7d: 112.88,
    predictedRate30d: 118.25,
    confidence: 0.78,
    timestamp: new Date(),
    network: Network.SOLANA_DEVNET
  },
  {
    id: '3',
    fromCurrency: 'MATIC',
    toCurrency: 'USD',
    currentRate: 0.58,
    predictedRate24h: 0.60,
    predictedRate7d: 0.65,
    predictedRate30d: 0.71,
    confidence: 0.82,
    timestamp: new Date(),
    network: Network.POLYGON_MUMBAI
  }
];

// Cryptocurrency logos for UI
export const currencyLogos = {
  ETH: 'ethereum',
  SOL: 'solana',
  MATIC: 'polygon',
  BTC: 'bitcoin',
  USDC: 'usd-coin'
};

// Network display names
export const networkNames = {
  [Network.ETH_SEPOLIA]: 'Ethereum Sepolia',
  [Network.POLYGON_MUMBAI]: 'Polygon Mumbai',
  [Network.SOLANA_DEVNET]: 'Solana Devnet'
};

// Generate mock data for charts
export const generatePriceHistory = (currency: string, days: number) => {
  const basePrice = currency === 'ETH' ? 2200 : currency === 'SOL' ? 100 : 0.55;
  const volatility = currency === 'ETH' ? 100 : currency === 'SOL' ? 10 : 0.05;
  const trend = Math.random() > 0.5 ? 1 : -1;
  
  const now = new Date();
  const data = [];
  
  for (let i = days; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    
    const randomChange = (Math.random() - 0.5) * volatility;
    const trendChange = (trend * i * volatility) / (days * 10);
    const price = basePrice + randomChange + trendChange;
    
    data.push({
      date: date.toISOString().split('T')[0],
      price: parseFloat(price.toFixed(2))
    });
  }
  
  return data;
};