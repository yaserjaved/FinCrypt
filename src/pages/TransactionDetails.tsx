import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Copy, Check, AlertTriangle, CheckCircle2, Clock, Info } from 'lucide-react';
import { formatAddress, formatTimestamp, getCurrencyByNetwork, getNetworkLabel } from '../lib/utils';
import { useWallet } from '../hooks/useWallet';
import { TransactionStatus } from '../types';
import toast from 'react-hot-toast';

const TransactionDetails: React.FC = () => {
  const { hash } = useParams<{ hash: string }>();
  const { transactions } = useWallet();
  const [copied, setCopied] = useState(false);
  const [showConfirmationInfo, setShowConfirmationInfo] = useState(false);
  
  const transaction = transactions.find(tx => tx.hash === hash);
  
  if (!transaction) {
    return (
      <div className="bg-gray-50 dark:bg-secondary-900 min-h-[calc(100vh-64px)]">
        <div className="container-custom py-8">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-secondary-900 dark:text-white mb-4">
              Transaction Not Found
            </h1>
            <Link to="/transactions" className="btn btn-primary">
              Back to Transactions
            </Link>
          </div>
        </div>
      </div>
    );
  }
  
  const currency = getCurrencyByNetwork(transaction.network);
  const gasFee = transaction.gasUsed && transaction.effectiveGasPrice
    ? (parseInt(transaction.gasUsed) * parseInt(transaction.effectiveGasPrice) / 1e18).toFixed(8)
    : null;
  
  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
    toast.success(`${label} copied to clipboard`);
  };
  
  const getStatusColor = (status: TransactionStatus) => {
    switch (status) {
      case TransactionStatus.CONFIRMED:
        return 'text-success-500';
      case TransactionStatus.PENDING:
        return 'text-warning-500';
      case TransactionStatus.FAILED:
        return 'text-error-500';
      default:
        return 'text-secondary-500';
    }
  };
  
  const getStatusIcon = (status: TransactionStatus) => {
    switch (status) {
      case TransactionStatus.CONFIRMED:
        return <CheckCircle2 className="w-5 h-5 text-success-500" />;
      case TransactionStatus.PENDING:
        return <Clock className="w-5 h-5 text-warning-500" />;
      case TransactionStatus.FAILED:
        return <AlertTriangle className="w-5 h-5 text-error-500" />;
      default:
        return null;
    }
  };
  
  const getExplorerUrl = () => {
    switch (transaction.network) {
      case 'eth_sepolia':
        return `https://sepolia.etherscan.io/tx/${transaction.hash}`;
      case 'polygon_mumbai':
        return `https://mumbai.polygonscan.com/tx/${transaction.hash}`;
      case 'solana_devnet':
        return `https://explorer.solana.com/tx/${transaction.hash}?cluster=devnet`;
      default:
        return '#';
    }
  };

  const getConfirmationSecurity = (confirmations: number) => {
    if (confirmations >= 12) return { level: 'Maximum', color: 'success' };
    if (confirmations >= 6) return { level: 'Very High', color: 'success' };
    if (confirmations >= 3) return { level: 'High', color: 'success' };
    if (confirmations >= 1) return { level: 'Medium', color: 'warning' };
    return { level: 'Low', color: 'warning' };
  };
  
  return (
    <div className="bg-gray-50 dark:bg-secondary-900 min-h-[calc(100vh-64px)]">
      <div className="container-custom py-8">
        <div className="mb-6">
          <Link
            to="/transactions"
            className="inline-flex items-center text-secondary-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Transactions
          </Link>
        </div>
        
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">
              Transaction Details
            </h1>
            <div className="flex items-center space-x-2">
              <span className={`flex items-center ${getStatusColor(transaction.status)}`}>
                {getStatusIcon(transaction.status)}
                <span className="ml-2 font-medium">
                  {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                </span>
              </span>
              <a
                href={getExplorerUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary text-sm"
              >
                <ExternalLink className="w-4 h-4 mr-2" />
                View in Explorer
              </a>
            </div>
          </div>
          
          <div className="grid gap-6">
            {/* Transaction Hash */}
            <div className="p-4 bg-gray-50 dark:bg-secondary-800 rounded-lg">
              <div className="flex justify-between items-start mb-1">
                <span className="text-sm text-secondary-500 dark:text-gray-400">
                  Transaction Hash
                </span>
                <button
                  onClick={() => copyToClipboard(transaction.hash, 'Transaction hash')}
                  className="p-1 hover:bg-gray-100 dark:hover:bg-secondary-700 rounded"
                >
                  {copied ? (
                    <Check className="w-4 h-4 text-success-500" />
                  ) : (
                    <Copy className="w-4 h-4 text-secondary-400" />
                  )}
                </button>
              </div>
              <p className="font-mono text-sm text-secondary-900 dark:text-white break-all">
                {transaction.hash}
              </p>
            </div>
            
            {/* Network & Block Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 dark:bg-secondary-800 rounded-lg">
                <span className="text-sm text-secondary-500 dark:text-gray-400">Network</span>
                <p className="font-medium text-secondary-900 dark:text-white mt-1">
                  {getNetworkLabel(transaction.network)}
                </p>
              </div>
              
              {transaction.blockNumber && (
                <div className="p-4 bg-gray-50 dark:bg-secondary-800 rounded-lg relative">
                  <span className="text-sm text-secondary-500 dark:text-gray-400">Block Number</span>
                  <div className="flex items-center mt-1">
                    <p className="font-medium text-secondary-900 dark:text-white">
                      {transaction.blockNumber.toLocaleString()}
                    </p>
                    {transaction.confirmations > 0 && (
                      <div className="relative ml-2">
                        <button
                          className="text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300"
                          onMouseEnter={() => setShowConfirmationInfo(true)}
                          onMouseLeave={() => setShowConfirmationInfo(false)}
                        >
                          <Info className="w-4 h-4" />
                        </button>
                        {showConfirmationInfo && (
                          <div className="absolute z-10 w-72 p-4 bg-white dark:bg-secondary-800 rounded-lg shadow-lg border border-gray-200 dark:border-secondary-700 -right-2 top-6">
                            <div className="absolute -top-2 right-2 w-4 h-4 bg-white dark:bg-secondary-800 border-t border-l border-gray-200 dark:border-secondary-700 transform rotate-45"></div>
                            <h4 className="font-medium text-secondary-900 dark:text-white mb-2">
                              Confirmation Details
                            </h4>
                            <div className="space-y-2 text-sm">
                              <p className="text-secondary-600 dark:text-gray-400">
                                Number of confirmations: <span className="font-medium text-secondary-900 dark:text-white">{transaction.confirmations}</span>
                              </p>
                              <p className="text-secondary-600 dark:text-gray-400">
                                Security level:{' '}
                                <span className={`font-medium text-${getConfirmationSecurity(transaction.confirmations).color}-500`}>
                                  {getConfirmationSecurity(transaction.confirmations).level}
                                </span>
                              </p>
                              <p className="text-secondary-600 dark:text-gray-400 text-xs mt-2">
                                The more confirmations, the more secure the transaction. 12+ confirmations is considered maximum security.
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                  {transaction.confirmations > 0 && (
                    <span className="text-sm text-success-500 block mt-1">
                      {transaction.confirmations} confirmation{transaction.confirmations !== 1 ? 's' : ''}
                    </span>
                  )}
                </div>
              )}
            </div>
            
            {/* From/To Addresses */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 dark:bg-secondary-800 rounded-lg">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-sm text-secondary-500 dark:text-gray-400">From</span>
                  <button
                    onClick={() => copyToClipboard(transaction.fromAddress, 'From address')}
                    className="p-1 hover:bg-gray-100 dark:hover:bg-secondary-700 rounded"
                  >
                    <Copy className="w-4 h-4 text-secondary-400" />
                  </button>
                </div>
                <p className="font-mono text-sm text-secondary-900 dark:text-white break-all">
                  {transaction.fromAddress}
                </p>
              </div>
              
              <div className="p-4 bg-gray-50 dark:bg-secondary-800 rounded-lg">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-sm text-secondary-500 dark:text-gray-400">To</span>
                  <button
                    onClick={() => copyToClipboard(transaction.toAddress, 'To address')}
                    className="p-1 hover:bg-gray-100 dark:hover:bg-secondary-700 rounded"
                  >
                    <Copy className="w-4 h-4 text-secondary-400" />
                  </button>
                </div>
                <p className="font-mono text-sm text-secondary-900 dark:text-white break-all">
                  {transaction.toAddress}
                </p>
              </div>
            </div>
            
            {/* Value & Gas Info */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-gray-50 dark:bg-secondary-800 rounded-lg">
                <span className="text-sm text-secondary-500 dark:text-gray-400">Value</span>
                <p className="font-medium text-secondary-900 dark:text-white mt-1">
                  {transaction.amount} {currency}
                </p>
              </div>
              
              {gasFee && (
                <div className="p-4 bg-gray-50 dark:bg-secondary-800 rounded-lg">
                  <span className="text-sm text-secondary-500 dark:text-gray-400">Gas Fee</span>
                  <p className="font-medium text-secondary-900 dark:text-white mt-1">
                    {gasFee} {currency}
                  </p>
                  <div className="mt-2 text-xs text-secondary-500 dark:text-gray-400">
                    <div>Gas Used: {parseInt(transaction.gasUsed!).toLocaleString()}</div>
                    <div>Gas Price: {(parseInt(transaction.effectiveGasPrice!) / 1e9).toFixed(2)} Gwei</div>
                  </div>
                </div>
              )}
            </div>
            
            {/* Timestamp */}
            <div className="p-4 bg-gray-50 dark:bg-secondary-800 rounded-lg">
              <span className="text-sm text-secondary-500 dark:text-gray-400">Timestamp</span>
              <p className="font-medium text-secondary-900 dark:text-white mt-1">
                {formatTimestamp(transaction.timestamp)}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TransactionDetails;