import React from 'react';
import { useWallet } from '../../hooks/useWallet';
import { formatAddress } from '../../lib/utils';

const ConnectButton: React.FC = () => {
  const { isConnected, address, connectors, connectWallet, disconnectWallet } = useWallet();

  if (isConnected && address) {
    return (
      <button
        onClick={() => disconnectWallet()}
        className="btn btn-secondary"
      >
        {formatAddress(address)}
      </button>
    );
  }

  return (
    <w3m-button />
  );
};

export default ConnectButton;