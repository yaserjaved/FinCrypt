import { createWeb3Modal } from '@web3modal/wagmi/react';
import { configureChains, createConfig } from 'wagmi';
import { sepolia, polygonMumbai } from 'wagmi/chains';
import { publicProvider } from 'wagmi/providers/public';
import { CoinbaseWalletConnector } from 'wagmi/connectors/coinbaseWallet';
import { WalletConnectConnector } from 'wagmi/connectors/walletConnect';
import { InjectedConnector } from 'wagmi/connectors/injected';

const projectId = '4a158c89e665ec617e114ee0ba1cbe83';

const metadata = {
  name: 'FinCrypt',
  description: 'AI-Integrated Blockchain Framework',
  url: 'http://localhost:5173', // Changed from https to http for localhost development
  icons: ['https://avatars.githubusercontent.com/u/37784886']
};

const { chains, publicClient } = configureChains(
  [sepolia, polygonMumbai],
  [publicProvider()]
);

export const config = createConfig({
  autoConnect: true,
  connectors: [
    new InjectedConnector({ 
      chains,
      options: {
        shimDisconnect: true,
      }
    }),
    new WalletConnectConnector({
      chains,
      options: {
        projectId,
        metadata,
        showQrModal: true,
        relayUrl: 'wss://relay.walletconnect.org',
      },
    }),
    new CoinbaseWalletConnector({
      chains,
      options: {
        appName: metadata.name,
        chainId: sepolia.id,
      },
    }),
  ],
  publicClient,
});

createWeb3Modal({
  wagmiConfig: config,
  projectId,
  chains,
  themeMode: 'light',
  themeVariables: {
    '--w3m-accent': '#6366f1',
    '--w3m-border-radius-master': '0.5rem',
  },
  defaultChain: sepolia,
  includeWalletIds: ['c57ca95b47569778a828d19178114f4db188b89b763c899ba0be274e97267d96'],
});

export { chains };