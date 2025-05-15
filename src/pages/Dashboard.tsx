import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  BarChart2,
  ArrowRight,
  AlertTriangle,
  Wallet as WalletIcon,
  Plus,
  X,
  Brain,
  Shield
} from 'lucide-react';
import WalletCard from '../components/wallet/WalletCard';
import TransactionList from '../components/transaction/TransactionList';
import AIInsightCard from '../components/insights/AIInsightCard';
import { mockFraudAlerts } from '../lib/mockData';
import { Network, Transaction } from '../types';
import { useWallet } from '../hooks/useWallet';
import { useCurrencyStore } from '../store/currencyStore';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

const Dashboard: React.FC = () => {
  const { wallets, transactions, connectWallet, loading } = useWallet();
  const { currency } = useCurrencyStore();
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [addingWallet, setAddingWallet] = useState(false);
  const [showNetworkDialog, setShowNetworkDialog] = useState(false);
  const navigate = useNavigate();
  
  const handleViewTransaction = (transaction: Transaction) => {
    setSelectedTransaction(transaction);
    navigate(`/transactions`);
  };
  
  const handleSend = (walletId: string) => {
    navigate('/send-receive', { state: { action: 'send', walletId } });
  };
  
  const handleReceive = (walletId: string) => {
    navigate('/send-receive', { state: { action: 'receive', walletId } });
  };

  const handleAddWallet = async (network: Network) => {
    try {
      setAddingWallet(true);
      await connectWallet(network);
      toast.success('Wallet added successfully');
      setShowNetworkDialog(false);
    } catch (error) {
      toast.error('Failed to add wallet');
    } finally {
      setAddingWallet(false);
    }
  };
  
  const recentTransactions = transactions.slice(0, 5);
  const recentAlerts = mockFraudAlerts.slice(0, 2);

  const networkOptions = [
    {
      network: Network.ETH_SEPOLIA,
      name: 'Ethereum',
      icon: 'https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/ethereum/info/logo.png'
    },
    {
      network: Network.POLYGON_MUMBAI,
      name: 'Polygon',
      icon: 'https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/polygon/info/logo.png'
    },
    {
      network: Network.SOLANA_DEVNET,
      name: 'Solana',
      icon: 'https://raw.githubusercontent.com/trustwallet/assets/master/blockchains/solana/info/logo.png'
    }
  ];
  
  return (
    <div className="bg-gray-50 dark:bg-secondary-900 min-h-[calc(100vh-64px)]">
      <div className="container-custom py-8">
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white mb-6">Dashboard</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Wallets Section */}
            <section>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-secondary-900 dark:text-white">
                  Your Wallets
                </h2>
                <button 
                  className="btn btn-secondary flex items-center space-x-1 text-sm"
                  onClick={() => setShowNetworkDialog(true)}
                  disabled={addingWallet}
                >
                  {addingWallet ? (
                    <>
                      <svg className="animate-spin h-4 w-4 mr-2" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Adding...
                    </>
                  ) : (
                    <>
                      <Plus className="w-4 h-4" />
                      <span>Add Wallet</span>
                    </>
                  )}
                </button>
              </div>
              
              {loading ? (
                <div className="text-center py-12">
                  <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-600 mx-auto"></div>
                  <p className="mt-4 text-secondary-600 dark:text-gray-400">Loading wallets...</p>
                </div>
              ) : wallets.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {wallets.map(wallet => (
                    <WalletCard
                      key={wallet.id}
                      wallet={wallet}
                      currency={currency}
                      onSend={() => handleSend(wallet.id)}
                      onReceive={() => handleReceive(wallet.id)}
                    />
                  ))}
                </div>
              ) : (
                <div className="card p-6 text-center">
                  <WalletIcon className="w-12 h-12 text-secondary-300 dark:text-secondary-700 mx-auto mb-4" />
                  <p className="text-secondary-600 dark:text-gray-400 mb-4">
                    No wallets found. Add a wallet to get started.
                  </p>
                  <button 
                    className="btn btn-primary"
                    onClick={() => setShowNetworkDialog(true)}
                    disabled={addingWallet}
                  >
                    Add Wallet
                  </button>
                </div>
              )}
            </section>
            
            {/* Recent Transactions */}
            <section>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold text-secondary-900 dark:text-white">
                  Recent Transactions
                </h2>
                <Link to="/transactions" className="text-primary-600 dark:text-primary-400 hover:underline flex items-center text-sm">
                  View all
                  <ArrowRight className="w-4 h-4 ml-1" />
                </Link>
              </div>
              
              <div className="card p-6">
                <TransactionList 
                  transactions={recentTransactions}
                  onViewTransaction={handleViewTransaction}
                  limit={5}
                />
              </div>
            </section>
          </div>
          
          {/* Sidebar */}
          <div className="space-y-6">
            {/* AI Insights */}
            <AIInsightCard network={Network.ETH_SEPOLIA} />
            
            {/* Recent Alerts */}
            <section>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-lg font-semibold text-secondary-900 dark:text-white flex items-center">
                  <AlertTriangle className="w-5 h-5 mr-2 text-warning-500" />
                  Recent Alerts
                </h2>
              </div>
              
              {recentAlerts.length > 0 ? (
                <div className="space-y-3">
                  {recentAlerts.map((alert) => (
                    <div key={alert.id} className="card p-4">
                      <div className="flex items-start">
                        <div className="p-2 rounded-full bg-warning-50 dark:bg-warning-500/10 mr-3">
                          <AlertTriangle className="w-5 h-5 text-warning-500" />
                        </div>
                        <div>
                          <div className="flex items-center">
                            <span className="font-medium text-secondary-900 dark:text-white">
                              {alert.riskLevel.toUpperCase()} Risk Alert
                            </span>
                            <span className="text-xs text-secondary-500 dark:text-gray-400 ml-2">
                              {new Date(alert.timestamp).toLocaleDateString()}
                            </span>
                          </div>
                          <p className="text-sm text-secondary-600 dark:text-gray-400 mt-1">
                            {alert.reason}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="card p-6 text-center">
                  <Shield className="w-12 h-12 text-success-500 mx-auto mb-4" />
                  <p className="text-secondary-600 dark:text-gray-400">
                    No alerts at this time
                  </p>
                </div>
              )}
            </section>
          </div>
        </div>
      </div>

      {/* Network Selection Dialog */}
      {showNetworkDialog && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
          <div className="bg-white dark:bg-secondary-800 rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
                Select Network
              </h3>
              <button 
                onClick={() => setShowNetworkDialog(false)}
                className="text-secondary-500 hover:text-secondary-700 dark:text-gray-400 dark:hover:text-gray-300"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <div className="grid grid-cols-1 gap-4">
              {networkOptions.map(option => (
                <button
                  key={option.network}
                  onClick={() => handleAddWallet(option.network)}
                  className="w-full p-4 btn btn-secondary justify-center hover:bg-gray-100 dark:hover:bg-secondary-700"
                  disabled={addingWallet}
                >
                  <div className="flex flex-col items-center">
                    <img 
                      src={option.icon} 
                      alt={option.name} 
                      className="w-12 h-12 mb-2" 
                    />
                    <span className="font-medium">{option.name}</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;