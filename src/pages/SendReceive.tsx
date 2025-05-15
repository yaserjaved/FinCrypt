import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowUpRight, ArrowDownRight, Copy, Check, Info, QrCode, Scan, Search, X } from 'lucide-react';
import toast from 'react-hot-toast';
import { formatAddress, getCurrencyByNetwork, getNetworkLabel } from '../lib/utils';
import { useWallet } from '../hooks/useWallet';
import QRCode from 'qrcode.react';
import QRScanner from '../components/wallet/QRScanner';
import GasFeeSelector from '../components/transaction/GasFeeSelector';
import { Decimal } from 'decimal.js';
import { demoAccounts } from '../lib/mockData';

interface LocationState {
  action?: 'send' | 'receive';
  walletId?: string;
}

const SendReceive: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { action = 'send', walletId } = (location.state as LocationState) || {};
  
  const { wallets, send, loading, calculateMaxAmount } = useWallet();
  const [activeTab, setActiveTab] = useState<'send' | 'receive'>(action);
  const [selectedWallet, setSelectedWallet] = useState(
    wallets.find(w => w.id === walletId) || wallets[0]
  );
  const [recipientAddress, setRecipientAddress] = useState('');
  const [amount, setAmount] = useState('');
  const [maxAmount, setMaxAmount] = useState('0');
  const [copied, setCopied] = useState(false);
  const [showScanner, setShowScanner] = useState(false);
  const [selectedGasSpeed, setSelectedGasSpeed] = useState('normal');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAccountSearch, setShowAccountSearch] = useState(false);

  const filteredAccounts = demoAccounts.filter(account => 
    account.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    account.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  useEffect(() => {
    if (selectedWallet) {
      const max = calculateMaxAmount(selectedWallet.id, selectedGasSpeed);
      setMaxAmount(max);
    }
  }, [selectedWallet, selectedGasSpeed]);

  const handleTabChange = (tab: 'send' | 'receive') => {
    setActiveTab(tab);
    setRecipientAddress('');
    setAmount('');
  };
  
  const handleWalletChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const wallet = wallets.find(w => w.id === e.target.value);
    if (wallet) {
      setSelectedWallet(wallet);
      setAmount(''); // Reset amount when wallet changes
    }
  };

  const handleMaxAmount = () => {
    setAmount(maxAmount);
  };

  const handleSelectAccount = (email: string) => {
    setRecipientAddress(email);
    setShowAccountSearch(false);
  };
  
  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedWallet) {
      toast.error('Please select a wallet');
      return;
    }
    
    try {
      // If recipient is an email, we're doing an internal transfer
      if (recipientAddress.includes('@')) {
        const recipientAccount = demoAccounts.find(acc => acc.email === recipientAddress);
        if (!recipientAccount) {
          throw new Error('Recipient account not found');
        }
        // Generate a demo address for the recipient
        const recipientAddress = `0x${recipientAccount.id}${Date.now().toString(16)}`;
        await send(selectedWallet.id, recipientAddress, amount, selectedGasSpeed);
      } else {
        // Regular blockchain transfer
        await send(selectedWallet.id, recipientAddress, amount, selectedGasSpeed);
      }
      
      toast.success('Transaction sent successfully');
      navigate('/dashboard');
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Failed to send transaction');
    }
  };
  
  const copyToClipboard = () => {
    if (selectedWallet) {
      navigator.clipboard.writeText(selectedWallet.address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
      toast.success('Address copied to clipboard');
    }
  };

  const handleScanResult = (result: string) => {
    // Extract address from various URI formats
    const addressMatch = result.match(/(?:ethereum:|polygon:|solana:)?([a-zA-Z0-9]{42,})/);
    if (addressMatch) {
      setRecipientAddress(addressMatch[1]);
    } else {
      toast.error('Invalid QR code format');
    }
  };
  
  if (wallets.length === 0) {
    return (
      <div className="bg-gray-50 dark:bg-secondary-900 min-h-[calc(100vh-64px)]">
        <div className="container-custom py-8">
          <div className="max-w-2xl mx-auto text-center">
            <h1 className="text-2xl font-bold text-secondary-900 dark:text-white mb-4">
              No Wallets Available
            </h1>
            <p className="text-secondary-600 dark:text-gray-400 mb-6">
              Please add a wallet from the dashboard before sending or receiving funds.
            </p>
            <button
              onClick={() => navigate('/dashboard')}
              className="btn btn-primary"
            >
              Go to Dashboard
            </button>
          </div>
        </div>
      </div>
    );
  }
  
  return (
    <div className="bg-gray-50 dark:bg-secondary-900 min-h-[calc(100vh-64px)]">
      <div className="container-custom py-8">
        <h1 className="text-2xl font-bold text-secondary-900 dark:text-white mb-6">
          Send & Receive
        </h1>
        
        <div className="max-w-2xl mx-auto">
          <div className="bg-white dark:bg-secondary-800 rounded-t-xl overflow-hidden">
            <div className="flex">
              <button
                className={`flex-1 py-4 text-center font-medium transition-colors ${
                  activeTab === 'send'
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 dark:bg-secondary-700 text-secondary-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-secondary-600'
                }`}
                onClick={() => handleTabChange('send')}
              >
                <div className="flex items-center justify-center space-x-2">
                  <ArrowUpRight className="w-5 h-5" />
                  <span>Send</span>
                </div>
              </button>
              <button
                className={`flex-1 py-4 text-center font-medium transition-colors ${
                  activeTab === 'receive'
                    ? 'bg-primary-600 text-white'
                    : 'bg-gray-100 dark:bg-secondary-700 text-secondary-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-secondary-600'
                }`}
                onClick={() => handleTabChange('receive')}
              >
                <div className="flex items-center justify-center space-x-2">
                  <ArrowDownRight className="w-5 h-5" />
                  <span>Receive</span>
                </div>
              </button>
            </div>
          </div>
          
          <div className="bg-white dark:bg-secondary-800 rounded-b-xl p-6 shadow-card">
            {activeTab === 'send' ? (
              <form onSubmit={handleSend}>
                <div className="space-y-6">
                  <div>
                    <label htmlFor="wallet" className="label">
                      Select Wallet
                    </label>
                    <select
                      id="wallet"
                      value={selectedWallet?.id || ''}
                      onChange={handleWalletChange}
                      className="input"
                    >
                      {wallets.map(wallet => (
                        <option key={wallet.id} value={wallet.id}>
                          {getNetworkLabel(wallet.network)} - {formatAddress(wallet.address)} ({wallet.balance} {getCurrencyByNetwork(wallet.network)})
                        </option>
                      ))}
                    </select>
                  </div>
                  
                  <div>
                    <label htmlFor="address" className="label">
                      Recipient Address or Email
                    </label>
                    <div className="relative">
                      <input
                        id="address"
                        type="text"
                        value={recipientAddress}
                        onChange={(e) => setRecipientAddress(e.target.value)}
                        placeholder="0x... or email@example.com"
                        className="input pr-24"
                        onFocus={() => setShowAccountSearch(true)}
                      />
                      <div className="absolute right-2 top-1/2 -translate-y-1/2 flex">
                        <button
                          type="button"
                          onClick={() => setShowAccountSearch(true)}
                          className="p-2 text-secondary-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 rounded-full hover:bg-gray-100 dark:hover:bg-secondary-700"
                        >
                          <Search className="w-5 h-5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setShowScanner(true)}
                          className="p-2 text-secondary-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 rounded-full hover:bg-gray-100 dark:hover:bg-secondary-700"
                        >
                          <Scan className="w-5 h-5" />
                        </button>
                      </div>
                    </div>

                    {/* Account Search Dialog */}
                    {showAccountSearch && (
                      <div className="absolute inset-0 bg-black/50 flex items-center justify-center z-50">
                        <div className="bg-white dark:bg-secondary-800 rounded-lg p-6 max-w-md w-full mx-4">
                          <div className="flex justify-between items-center mb-4">
                            <h3 className="text-lg font-semibold text-secondary-900 dark:text-white">
                              Search Accounts
                            </h3>
                            <button
                              onClick={() => setShowAccountSearch(false)}
                              className="text-secondary-500 hover:text-secondary-700 dark:text-gray-400 dark:hover:text-gray-300"
                            >
                              <X className="w-5 h-5" />
                            </button>
                          </div>

                          <input
                            type="text"
                            placeholder="Search by name or email..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="input mb-4"
                          />

                          <div className="space-y-2 max-h-60 overflow-y-auto">
                            {filteredAccounts.map((account) => (
                              <button
                                key={account.id}
                                onClick={() => handleSelectAccount(account.email)}
                                className="w-full p-3 text-left hover:bg-gray-100 dark:hover:bg-secondary-700 rounded-lg transition-colors"
                              >
                                <div className="font-medium text-secondary-900 dark:text-white">
                                  {account.name}
                                </div>
                                <div className="text-sm text-secondary-500 dark:text-gray-400">
                                  {account.email}
                                </div>
                              </button>
                            ))}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div>
                    <div className="flex justify-between">
                      <label htmlFor="amount" className="label">
                        Amount
                      </label>
                      {selectedWallet && (
                        <span className="text-sm text-secondary-500 dark:text-gray-400">
                          Balance: {selectedWallet.balance} {getCurrencyByNetwork(selectedWallet.network)}
                        </span>
                      )}
                    </div>
                    <div className="relative">
                      <input
                        id="amount"
                        type="text"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="0.00"
                        className="input pr-32"
                      />
                      <div className="absolute inset-y-0 right-0 flex items-center">
                        <button
                          type="button"
                          onClick={handleMaxAmount}
                          className="px-2 py-1 text-xs font-medium text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 mr-2"
                        >
                          MAX
                        </button>
                        <span className="pr-3 text-secondary-500 dark:text-gray-400">
                          {selectedWallet ? getCurrencyByNetwork(selectedWallet.network) : 'ETH'}
                        </span>
                      </div>
                    </div>
                  </div>

                  {selectedWallet && (
                    <GasFeeSelector
                      selectedSpeed={selectedGasSpeed}
                      onSelect={setSelectedGasSpeed}
                      network={selectedWallet.network}
                      amount={amount}
                      maxAmount={maxAmount}
                      onMaxAmountChange={setMaxAmount}
                    />
                  )}
                  
                  <div className="p-3 rounded-md bg-warning-50 dark:bg-warning-500/10 text-warning-700 dark:text-warning-400 flex items-start text-sm">
                    <Info className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" />
                    <p>
                      This is a testnet transaction. Make sure you're sending to a valid address on the same network. Transactions cannot be reversed.
                    </p>
                  </div>
                  
                  <button
                    type="submit"
                    disabled={loading}
                    className="btn btn-primary w-full flex justify-center items-center"
                  >
                    {loading ? (
                      <svg className="animate-spin h-5 w-5 text-white" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                    ) : (
                      <>
                        <ArrowUpRight className="w-5 h-5 mr-2" />
                        Send Transaction
                      </>
                    )}
                  </button>
                </div>
              </form>
            ) : (
              <div className="space-y-6">
                <div>
                  <label htmlFor="receive-wallet" className="label">
                    Select Wallet
                  </label>
                  <select
                    id="receive-wallet"
                    value={selectedWallet?.id || ''}
                    onChange={handleWalletChange}
                    className="input"
                  >
                    {wallets.map(wallet => (
                      <option key={wallet.id} value={wallet.id}>
                        {getNetworkLabel(wallet.network)} - {formatAddress(wallet.address)} ({wallet.balance} {getCurrencyByNetwork(wallet.network)})
                      </option>
                    ))}
                  </select>
                </div>
                
                {selectedWallet && (
                  <div className="p-4 border border-gray-200 dark:border-secondary-700 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <h3 className="font-medium text-secondary-900 dark:text-white">
                        Your {getNetworkLabel(selectedWallet.network)} Address
                      </h3>
                      <button
                        onClick={copyToClipboard}
                        className="p-2 text-secondary-500 hover:text-primary-600 dark:text-gray-400 dark:hover:text-primary-400 rounded-full hover:bg-gray-100 dark:hover:bg-secondary-700"
                        aria-label="Copy address"
                      >
                        {copied ? (
                          <Check className="w-5 h-5 text-success-500" />
                        ) : (
                          <Copy className="w-5 h-5" />
                        )}
                      </button>
                    </div>
                    <p className="break-all font-mono text-sm text-secondary-700 dark:text-gray-300 p-3 bg-gray-50 dark:bg-secondary-700 rounded">
                      {selectedWallet.address}
                    </p>
                  </div>
                )}
                
                {selectedWallet && (
                  <div className="flex justify-center">
                    <QRCode
                      value={selectedWallet.address}
                      size={250}
                      level="H"
                      includeMargin={true}
                      className="p-4 bg-white rounded-lg"
                    />
                  </div>
                )}
                
                <div className="p-3 rounded-md bg-warning-50 dark:bg-warning-500/10 text-warning-700 dark:text-warning-400 flex items-start text-sm">
                  <Info className="w-5 h-5 mr-2 flex-shrink-0 mt-0.5" />
                  <p>
                    This is a testnet wallet. Only receive testnet tokens on this address. Any real cryptocurrency sent to this address may be lost permanently.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* QR Scanner Modal */}
      {showScanner && (
        <QRScanner
          onScan={handleScanResult}
          onClose={() => setShowScanner(false)}
        />
      )}
    </div>
  );
};

export default SendReceive;