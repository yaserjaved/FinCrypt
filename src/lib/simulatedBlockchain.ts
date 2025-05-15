import { Network, Transaction, TransactionStatus, TransactionType, Wallet, WalletType } from '../types';
import { delay } from './utils';
import { ethers } from 'ethers';

// In-memory storage with persistence
const STORAGE_KEY = 'blockchain_state';

interface BlockchainState {
  wallets: Wallet[];
  transactions: Transaction[];
  lastBlock: number;
}

// Load state from localStorage
const loadState = (): BlockchainState => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const state = JSON.parse(saved);
      // Convert date strings back to Date objects
      state.transactions = state.transactions.map((tx: any) => ({
        ...tx,
        timestamp: new Date(tx.timestamp)
      }));
      return state;
    }
  } catch (error) {
    console.error('Failed to load blockchain state:', error);
  }
  return { wallets: [], transactions: [], lastBlock: 0 };
};

// Save state to localStorage
const saveState = (state: BlockchainState) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (error) {
    console.error('Failed to save blockchain state:', error);
  }
};

let state = loadState();

// Generate deterministic address based on timestamp and network
const generateAddress = (network: Network): string => {
  const timestamp = Date.now().toString();
  const randomBytes = ethers.randomBytes(32);
  const hash = ethers.keccak256(
    ethers.concat([
      ethers.toUtf8Bytes(timestamp),
      ethers.toUtf8Bytes(network),
      randomBytes
    ])
  );
  return ethers.getAddress(hash.slice(0, 42));
};

// Create wallet
export const createWallet = async (network: Network): Promise<Wallet> => {
  await delay(1000); // Simulate network delay
  
  const wallet: Wallet = {
    id: ethers.keccak256(ethers.randomBytes(32)),
    address: generateAddress(network),
    type: network.startsWith('eth') ? WalletType.ETHEREUM : WalletType.SOLANA,
    balance: '100.0000', // Start with 100 test tokens
    network,
    userId: 'demo-user'
  };
  
  state.wallets.push(wallet);
  saveState(state);
  
  return wallet;
};

// Get wallet balance
export const getBalance = async (address: string): Promise<string> => {
  await delay(500);
  const wallet = state.wallets.find(w => w.address.toLowerCase() === address.toLowerCase());
  return wallet?.balance || '0';
};

// Validate transaction
const validateTransaction = (
  fromAddress: string,
  toAddress: string,
  amount: string,
  network: Network
): { fromWallet: Wallet; valid: boolean; error?: string } => {
  // Find sender wallet
  const fromWallet = state.wallets.find(w => w.address.toLowerCase() === fromAddress.toLowerCase());
  if (!fromWallet) {
    return { fromWallet: null!, valid: false, error: 'Sender wallet not found' };
  }

  // Check network match
  if (fromWallet.network !== network) {
    return { fromWallet, valid: false, error: 'Network mismatch' };
  }

  // Check sufficient balance
  if (parseFloat(amount) > parseFloat(fromWallet.balance)) {
    return { fromWallet, valid: false, error: 'Insufficient balance' };
  }

  // Check valid amount
  if (parseFloat(amount) <= 0) {
    return { fromWallet, valid: false, error: 'Invalid amount' };
  }

  // Check valid recipient address
  if (!toAddress || toAddress.length < 42) {
    return { fromWallet, valid: false, error: 'Invalid recipient address' };
  }

  return { fromWallet, valid: true };
};

// Send transaction
export const sendTransaction = async (
  fromAddress: string,
  toAddress: string,
  amount: string,
  network: Network
): Promise<Transaction> => {
  await delay(2000); // Simulate transaction time
  
  // Validate transaction
  const { fromWallet, valid, error } = validateTransaction(fromAddress, toAddress, amount, network);
  if (!valid) {
    throw new Error(error);
  }
  
  // Create transaction
  const tx: Transaction = {
    id: ethers.keccak256(ethers.randomBytes(32)),
    hash: ethers.keccak256(ethers.randomBytes(32)),
    amount,
    fromAddress,
    toAddress,
    type: TransactionType.SEND,
    network,
    timestamp: new Date(),
    status: TransactionStatus.PENDING,
    walletId: fromWallet.id,
    blockNumber: ++state.lastBlock,
    gasUsed: '21000',
    effectiveGasPrice: '1500000000',
    confirmations: 0
  };
  
  // Update sender balance
  fromWallet.balance = (parseFloat(fromWallet.balance) - parseFloat(amount)).toFixed(4);
  
  // Update recipient balance if it's a local wallet
  const toWallet = state.wallets.find(w => w.address.toLowerCase() === toAddress.toLowerCase());
  if (toWallet && toWallet.network === network) {
    toWallet.balance = (parseFloat(toWallet.balance) + parseFloat(amount)).toFixed(4);
    
    // Create receive transaction for recipient
    const receiveTx: Transaction = {
      ...tx,
      id: ethers.keccak256(ethers.randomBytes(32)),
      type: TransactionType.RECEIVE,
      walletId: toWallet.id
    };
    state.transactions.push(receiveTx);
  }
  
  // Add send transaction
  state.transactions.push(tx);
  saveState(state);
  
  // Simulate confirmation after delay
  setTimeout(() => {
    tx.status = TransactionStatus.CONFIRMED;
    tx.confirmations = 1;
    saveState(state);
  }, 5000);
  
  return tx;
};

// Get transaction history
export const getTransactionHistory = async (address: string): Promise<Transaction[]> => {
  await delay(1000);
  return state.transactions
    .filter(tx => 
      tx.fromAddress.toLowerCase() === address.toLowerCase() || 
      tx.toAddress.toLowerCase() === address.toLowerCase()
    )
    .sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime())
    .slice(0, 50);
};

// Get transaction details
export const getTransactionDetails = async (hash: string): Promise<Transaction> => {
  await delay(500);
  const tx = state.transactions.find(t => t.hash === hash);
  if (!tx) throw new Error('Transaction not found');
  return tx;
};

// Subscribe to new transactions
export const subscribeToTransactions = (
  callback: (transaction: Transaction) => void
) => {
  // Simulate real-time updates every 10 seconds
  const interval = setInterval(() => {
    const randomWallet = state.wallets[Math.floor(Math.random() * state.wallets.length)];
    if (!randomWallet) return;
    
    const tx: Transaction = {
      id: ethers.keccak256(ethers.randomBytes(32)),
      hash: ethers.keccak256(ethers.randomBytes(32)),
      amount: (Math.random() * 10).toFixed(4),
      fromAddress: generateAddress(randomWallet.network),
      toAddress: randomWallet.address,
      type: TransactionType.RECEIVE,
      network: randomWallet.network,
      timestamp: new Date(),
      status: TransactionStatus.CONFIRMED,
      walletId: randomWallet.id,
      blockNumber: ++state.lastBlock,
      gasUsed: '21000',
      effectiveGasPrice: '1500000000',
      confirmations: 1
    };
    
    state.transactions.push(tx);
    randomWallet.balance = (parseFloat(randomWallet.balance) + parseFloat(tx.amount)).toFixed(4);
    saveState(state);
    
    callback(tx);
  }, 10000);
  
  return () => clearInterval(interval);
};