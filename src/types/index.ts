export interface User {
  id: string;
  email: string;
  name: string;
  wallets: Wallet[];
  createdAt: Date;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
}

export interface Wallet {
  id: string;
  address: string;
  type: WalletType;
  balance: string;
  network: Network;
  userId: string;
}

export enum WalletType {
  ETHEREUM = 'ethereum',
  SOLANA = 'solana'
}

export enum Network {
  ETH_SEPOLIA = 'eth_sepolia',
  POLYGON_MUMBAI = 'polygon_mumbai',
  SOLANA_DEVNET = 'solana_devnet'
}

export interface Transaction {
  id: string;
  amount: string;
  fromAddress: string;
  toAddress: string;
  type: TransactionType;
  network: Network;
  timestamp: Date;
  status: TransactionStatus;
  hash: string;
  walletId: string;
  blockNumber?: number;
  gasUsed?: string;
  effectiveGasPrice?: string;
  confirmations: number;
}

export interface TransactionDetails extends Transaction {
  fee: number;
}

export enum TransactionType {
  SEND = 'send',
  RECEIVE = 'receive'
}

export enum TransactionStatus {
  PENDING = 'pending',
  CONFIRMED = 'confirmed',
  FAILED = 'failed'
}

export interface FraudAlert {
  id: string;
  transactionId: string;
  riskLevel: RiskLevel;
  reason: string;
  timestamp: Date;
}

export enum RiskLevel {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high'
}

export interface ExchangeRatePrediction {
  id: string;
  fromCurrency: string;
  toCurrency: string;
  currentRate: number;
  predictedRate24h: number;
  predictedRate7d: number;
  predictedRate30d: number;
  confidence: number;
  timestamp: Date;
  network: Network;
}

export enum ThemeMode {
  LIGHT = 'light',
  DARK = 'dark'
}