import React from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { Network } from '../../types';

interface QRCodeProps {
  address: string;
  network: Network;
  size?: number;
}

const QRCode: React.FC<QRCodeProps> = ({ address, network, size = 200 }) => {
  // Create payment URI based on network
  const getPaymentURI = () => {
    switch (network) {
      case Network.ETH_SEPOLIA:
        return `ethereum:${address}`;
      case Network.POLYGON_MUMBAI:
        return `polygon:${address}`;
      case Network.SOLANA_DEVNET:
        return `solana:${address}`;
      default:
        return address;
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-4 bg-white rounded-lg">
      <QRCodeSVG
        value={getPaymentURI()}
        size={size}
        level="H"
        includeMargin={true}
        imageSettings={{
          src: "/blockchain-logo.png",
          x: undefined,
          y: undefined,
          height: 24,
          width: 24,
          excavate: true,
        }}
      />
      <p className="mt-2 text-sm text-secondary-500 break-all text-center">
        {address}
      </p>
    </div>
  );
};

export default QRCode;