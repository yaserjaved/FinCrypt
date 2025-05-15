import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { Network, Transaction, TransactionStatus, TransactionType, Wallet } from '../types';
import { ethers } from 'ethers';
import { Decimal } from 'decimal.js';

interface WalletState {
  wallets: Wallet[];
  transactions: Transaction[];
  addWallet: (wallet: Wallet) => void;
  removeWallet: (id: string) => void;
  updateWalletBalance: (id: string, newBalance: string) => void;
  addTransaction: (transaction: Transaction) => void;
  updateTransaction: (hash: string, updates: Partial<Transaction>) => void;
  sendTransaction: (fromWalletId: string, toAddress: string, amount: string, gasSpeed: string) => Promise<Transaction>;
  calculateMaxAmount: (walletId: string, gasSpeed: string) => string;
  estimateGasFee: (network: Network, gasSpeed: string) => Decimal;
  connectWallet: (network: Network) => Promise<Wallet>;
}

const getConfirmationTime = (gasSpeed: string): { min: number; max: number } => {
  switch (gasSpeed) {
    case 'slow':
      return { min: 30000, max: 60000 }; // 30-60 seconds for demo
    case 'normal':
      return { min: 15000, max: 30000 }; // 15-30 seconds for demo
    case 'fast':
      return { min: 5000, max: 15000 }; // 5-15 seconds for demo
    default:
      return { min: 15000, max: 30000 }; // Default to normal
  }
};

const calculateGasFee = (network: Network, gasSpeed: string): Decimal => {
  const baseGas = network.includes('eth') ? 30 : network.includes('polygon') ? 100 : 1;
  const gasMultiplier = gasSpeed === 'slow' ? 1 : gasSpeed === 'fast' ? 2 : 1.5;
  const gasPrice = Math.floor(baseGas * gasMultiplier);
  const gasUsed = new Decimal('21000');
  const effectiveGasPrice = new Decimal(gasPrice).times(1e9);
  return gasUsed.times(effectiveGasPrice).div(1e18);
};

export const useWalletStore = create<WalletState>()(
  persist(
    (set, get) => ({
      wallets: [],
      transactions: [],

      connectWallet: async (network: Network) => {
        const walletId = ethers.keccak256(ethers.randomBytes(32));
        const address = ethers.getAddress(ethers.keccak256(ethers.randomBytes(32)).slice(0, 42));
        
        const wallet: Wallet = {
          id: walletId,
          address,
          type: network.startsWith('eth') ? 'ethereum' : 'solana',
          balance: '100.0000', // Start with test tokens
          network,
          userId: 'demo-user'
        };

        set((state) => ({
          wallets: [...state.wallets, wallet]
        }));

        return wallet;
      },

      addWallet: (wallet) => 
        set((state) => ({
          wallets: [...state.wallets, wallet]
        })),

      removeWallet: (id) =>
        set((state) => ({
          wallets: state.wallets.filter((w) => w.id !== id)
        })),

      updateWalletBalance: (id, newBalance) =>
        set((state) => ({
          wallets: state.wallets.map((w) =>
            w.id === id ? { ...w, balance: newBalance } : w
          )
        })),

      addTransaction: (transaction) =>
        set((state) => ({
          transactions: [transaction, ...state.transactions]
        })),

      updateTransaction: (hash, updates) =>
        set((state) => ({
          transactions: state.transactions.map((tx) =>
            tx.hash === hash ? { ...tx, ...updates } : tx
          )
        })),

      calculateMaxAmount: (walletId: string, gasSpeed: string): string => {
        const state = get();
        const wallet = state.wallets.find(w => w.id === walletId);
        if (!wallet) return '0';

        const balance = new Decimal(wallet.balance);
        const gasFee = calculateGasFee(wallet.network, gasSpeed);
        
        if (balance.lessThan(gasFee)) return '0';
        
        return balance.minus(gasFee).toFixed(8);
      },

      estimateGasFee: (network: Network, gasSpeed: string): Decimal => {
        return calculateGasFee(network, gasSpeed);
      },

      sendTransaction: async (fromWalletId, toAddress, amount, gasSpeed) => {
        const state = get();
        const fromWallet = state.wallets.find(w => w.id === fromWalletId);
        
        if (!fromWallet) {
          throw new Error('Sender wallet not found');
        }

        if (parseFloat(amount) <= 0) {
          throw new Error('Invalid amount');
        }

        const gasFee = calculateGasFee(fromWallet.network, gasSpeed);
        const totalRequired = new Decimal(amount).plus(gasFee);
        const currentBalance = new Decimal(fromWallet.balance);

        if (totalRequired.greaterThan(currentBalance)) {
          throw new Error('Insufficient balance for transaction and gas fee');
        }

        if (!toAddress || toAddress.length < 42) {
          throw new Error('Invalid recipient address');
        }

        const blockNumber = Math.floor(Math.random() * 1000000) + 1;
        const baseGas = fromWallet.network.includes('eth') ? 30 : fromWallet.network.includes('polygon') ? 100 : 1;
        const gasMultiplier = gasSpeed === 'slow' ? 1 : gasSpeed === 'fast' ? 2 : 1.5;
        const gasPrice = Math.floor(baseGas * gasMultiplier);
        
        const gasUsed = '21000';
        const effectiveGasPrice = (gasPrice * 1e9).toString();

        const tx: Transaction = {
          id: ethers.keccak256(ethers.randomBytes(32)),
          hash: ethers.keccak256(ethers.randomBytes(32)),
          amount,
          fromAddress: fromWallet.address,
          toAddress,
          type: TransactionType.SEND,
          network: fromWallet.network,
          timestamp: new Date(),
          status: TransactionStatus.PENDING,
          walletId: fromWallet.id,
          blockNumber,
          gasUsed,
          effectiveGasPrice,
          confirmations: 0
        };

        const newBalance = currentBalance.minus(totalRequired).toFixed(4);
        state.updateWalletBalance(fromWallet.id, newBalance);

        state.addTransaction(tx);

        const toWallet = state.wallets.find(w => 
          w.address.toLowerCase() === toAddress.toLowerCase() && 
          w.network === fromWallet.network
        );

        let receiveTx: Transaction | null = null;

        if (toWallet) {
          const newToBalance = new Decimal(toWallet.balance).plus(amount).toFixed(4);
          state.updateWalletBalance(toWallet.id, newToBalance);

          receiveTx = {
            ...tx,
            id: ethers.keccak256(ethers.randomBytes(32)),
            type: TransactionType.RECEIVE,
            walletId: toWallet.id,
            status: TransactionStatus.PENDING,
            confirmations: 0
          };
          state.addTransaction(receiveTx);
        }

        const { min, max } = getConfirmationTime(gasSpeed);
        const confirmationTime = Math.floor(Math.random() * (max - min + 1)) + min;

        setTimeout(() => {
          state.updateTransaction(tx.hash, {
            status: TransactionStatus.CONFIRMED,
            confirmations: 1
          });
          
          if (receiveTx) {
            state.updateTransaction(receiveTx.hash, {
              status: TransactionStatus.CONFIRMED,
              confirmations: 1
            });
          }

          let confirmations = 1;
          const confirmationInterval = setInterval(() => {
            if (confirmations >= 12) {
              clearInterval(confirmationInterval);
              return;
            }
            confirmations++;
            state.updateTransaction(tx.hash, { confirmations });
            if (receiveTx) {
              state.updateTransaction(receiveTx.hash, { confirmations });
            }
          }, 5000);
        }, confirmationTime);

        return tx;
      }
    }),
    {
      name: 'wallet-storage',
      partialize: (state) => ({
        wallets: state.wallets,
        transactions: state.transactions.map(tx => ({
          ...tx,
          timestamp: tx.timestamp.toISOString()
        }))
      }),
      onRehydrateStorage: () => (state) => {
        if (state?.transactions) {
          state.transactions = state.transactions.map(tx => ({
            ...tx,
            timestamp: new Date(tx.timestamp)
          }));
        }
      }
    }
  )
);