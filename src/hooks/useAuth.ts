import { useState, useEffect } from 'react';
import { User } from '../types';
import { delay } from '../lib/utils';
import { useWallet } from './useWallet';
import { demoAccounts } from '../lib/mockData';
import { Network } from '../types';

interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  loading: boolean;
  error: string | null;
}

export const useAuth = () => {
  const { connectWallet } = useWallet();
  const [state, setState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    loading: false,
    error: null,
  });

  const createInitialWallets = async (userId: string) => {
    // Create one wallet for each supported network
    const networks = [Network.ETH_SEPOLIA, Network.POLYGON_MUMBAI, Network.SOLANA_DEVNET];
    const wallets = [];
    
    for (const network of networks) {
      try {
        const success = await connectWallet(network);
        if (success) {
          wallets.push(success);
        }
      } catch (error) {
        console.error(`Failed to create wallet for network ${network}:`, error);
      }
    }
    
    return wallets;
  };

  const login = async (email: string, password: string) => {
    setState({ ...state, loading: true, error: null });
    
    try {
      await delay(1000);
      
      const account = demoAccounts.find(acc => acc.email === email);
      
      if (account && password === 'password') {
        // Create initial wallets for new users
        const wallets = await createInitialWallets(account.id);
        
        const user: User = {
          id: account.id,
          email: account.email,
          name: account.name,
          wallets: wallets,
          createdAt: new Date(),
        };
        
        setState({
          user,
          isAuthenticated: true,
          loading: false,
          error: null,
        });
        return true;
      } else {
        throw new Error('Invalid email or password');
      }
    } catch (error) {
      setState({
        ...state,
        loading: false,
        error: error instanceof Error ? error.message : 'Login failed',
      });
      return false;
    }
  };

  const register = async (email: string, password: string, name: string) => {
    setState({ ...state, loading: true, error: null });
    
    try {
      await delay(1500);
      
      const userId = `user-${Date.now()}`;
      const wallets = await createInitialWallets(userId);
      
      const newUser: User = {
        id: userId,
        email,
        name,
        wallets,
        createdAt: new Date(),
      };
      
      setState({
        user: newUser,
        isAuthenticated: true,
        loading: false,
        error: null,
      });
      
      return true;
    } catch (error) {
      setState({
        ...state,
        loading: false,
        error: error instanceof Error ? error.message : 'Registration failed',
      });
      return false;
    }
  };

  const logout = async () => {
    setState({ ...state, loading: true });
    
    try {
      await delay(500);
      setState({
        user: null,
        isAuthenticated: false,
        loading: false,
        error: null,
      });
      return true;
    } catch (error) {
      setState({
        ...state,
        loading: false,
        error: error instanceof Error ? error.message : 'Logout failed',
      });
      return false;
    }
  };

  return {
    ...state,
    login,
    register,
    logout,
  };
};