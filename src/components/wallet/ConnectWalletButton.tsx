import React from 'react';
import { Wallet as WalletIcon } from 'lucide-react';
import { useWallet } from '../../hooks/useWallet';
import { formatAddress } from '../../lib/utils';

const ConnectWalletButton: React.FC = () => {
  const { connectedWallet, connectWallet, disconnectWallet, loading } = useWallet();

  if (loading) {
    return (
      <button className="btn btn-secondary" disabled>
        <svg className="animate-spin h-5 w-5 mr-2" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
        Connecting...
      </button>
    );
  }

  if (connectedWallet) {
    return (
      <button
        onClick={() => disconnectWallet()}
        className="btn btn-secondary flex items-center"
      >
        <WalletIcon className="w-4 h-4 mr-2" />
        {formatAddress(connectedWallet.address)} ({connectedWallet.balance} ETH)
      </button>
    );
  }

  return (
    <button
      onClick={() => connectWallet()}
      className="btn btn-primary flex items-center"
    >
      <WalletIcon className="w-4 h-4 mr-2" />
      Connect Demo Wallet
    </button>
  );
};

export default ConnectWalletButton