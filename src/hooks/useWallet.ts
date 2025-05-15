import { useState } from 'react';
import { Network, Wallet, WalletType } from '../types';
import { useWalletStore } from '../store/walletStore';
import { ethers } from 'ethers';

export const useWallet = () => {
  const {
    wallets,
    transactions,
    addWallet,
    removeWallet,
    sendTransaction,
    calculateMaxAmount: calculateStoreMaxAmount
  } = useWalletStore();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const generateWalletAddress = (network: Network): string => {
    const randomBytes = ethers.randomBytes(32);
    const hash = ethers.keccak256(randomBytes);
    return ethers.getAddress(hash.slice(0, 42));
  };

  const connectWallet = async (network: Network = Network.ETH_SEPOLIA) => {
    try {
      setLoading(true);
      setError(null);

      const wallet: Wallet = {
        id: ethers.keccak256(ethers.randomBytes(32)),
        address: generateWalletAddress(network),
        type: network.startsWith('eth') ? WalletType.ETHEREUM : WalletType.SOLANA,
        balance: '100.0000', // Start with test tokens
        network,
        userId: 'demo-user'
      };

      addWallet(wallet);
      return true;
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Failed to connect wallet';
      setError(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  };

  const disconnectWallet = (walletId: string) => {
    removeWallet(walletId);
  };

  const send = async (fromWalletId: string, toAddress: string, amount: string) => {
    try {
      setLoading(true);
      setError(null);
      await sendTransaction(fromWalletId, toAddress, amount);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Transaction failed';
      setError(message);
      throw new Error(message);
    } finally {
      setLoading(false);
    }
  };

  const calculateMaxAmount = (walletId: string, gasSpeed: string = 'normal') => {
    return calculateStoreMaxAmount(walletId, gasSpeed);
  };

  return {
    wallets,
    transactions,
    loading,
    error,
    connectWallet,
    disconnectWallet,
    send,
    calculateMaxAmount
  };
};