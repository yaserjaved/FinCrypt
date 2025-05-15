import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Clock, AlertTriangle, ExternalLink } from 'lucide-react';
import { useWallet } from '../hooks/useWallet';
import { formatAddress, formatTimestamp, getCurrencyByNetwork, getNetworkLabel } from '../lib/utils';
import { TransactionStatus } from '../types';

const Explorer: React.FC = () => {
  const { hash } = useParams<{ hash: string }>();
  const { transactions } = useWallet();
  const transaction = transactions.find(tx => tx.hash === hash);

  if (!transaction) {
    return (
      <div className="bg-gray-50 dark:bg-secondary-900 min-h-screen">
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

  return (
    <div className="bg-gray-50 dark:bg-secondary-900 min-h-screen">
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

        <div className="bg-white dark:bg-secondary-800 rounded-lg shadow-sm">
          {/* Header */}
          <div className="border-b border-gray-200 dark:border-secondary-700 p-6">
            <div className="flex items-center justify-between">
              <h1 className="text-xl font-semibold text-secondary-900 dark:text-white">
                Transaction Details
              </h1>
              <div className="flex items-center space-x-2">
                <span className={`flex items-center ${getStatusColor(transaction.status)}`}>
                  {getStatusIcon(transaction.status)}
                  <span className="ml-2 font-medium">
                    {transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)}
                  </span>
                </span>
              </div>
            </div>
          </div>

          {/* Transaction Overview */}
          <div className="p-6 border-b border-gray-200 dark:border-secondary-700">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h2 className="text-sm font-medium text-secondary-500 dark:text-gray-400 mb-2">
                  Transaction Hash
                </h2>
                <p className="font-mono text-secondary-900 dark:text-white break-all">
                  {transaction.hash}
                </p>
              </div>
              <div>
                <h2 className="text-sm font-medium text-secondary-500 dark:text-gray-400 mb-2">
                  Status
                </h2>
                <div className="flex items-center">
                  {getStatusIcon(transaction.status)}
                  <span className={`ml-2 ${getStatusColor(transaction.status)}`}>
                    {transaction.status === TransactionStatus.PENDING ? (
                      <div className="flex items-center">
                        <span>Pending</span>
                        <div className="ml-2 flex space-x-1">
                          <div className="w-1 h-1 bg-warning-500 rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
                          <div className="w-1 h-1 bg-warning-500 rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
                          <div className="w-1 h-1 bg-warning-500 rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
                        </div>
                      </div>
                    ) : (
                      transaction.status.charAt(0).toUpperCase() + transaction.status.slice(1)
                    )}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Transaction Details */}
          <div className="p-6">
            <div className="grid gap-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h2 className="text-sm font-medium text-secondary-500 dark:text-gray-400 mb-2">
                    From
                  </h2>
                  <p className="font-mono text-secondary-900 dark:text-white break-all">
                    {transaction.fromAddress}
                  </p>
                </div>
                <div>
                  <h2 className="text-sm font-medium text-secondary-500 dark:text-gray-400 mb-2">
                    To
                  </h2>
                  <p className="font-mono text-secondary-900 dark:text-white break-all">
                    {transaction.toAddress}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div>
                  <h2 className="text-sm font-medium text-secondary-500 dark:text-gray-400 mb-2">
                    Value
                  </h2>
                  <p className="text-secondary-900 dark:text-white">
                    {transaction.amount} {currency}
                  </p>
                </div>
                {gasFee && (
                  <div>
                    <h2 className="text-sm font-medium text-secondary-500 dark:text-gray-400 mb-2">
                      Transaction Fee
                    </h2>
                    <p className="text-secondary-900 dark:text-white">
                      {gasFee} {currency}
                    </p>
                  </div>
                )}
                <div>
                  <h2 className="text-sm font-medium text-secondary-500 dark:text-gray-400 mb-2">
                    Network
                  </h2>
                  <p className="text-secondary-900 dark:text-white">
                    {getNetworkLabel(transaction.network)}
                  </p>
                </div>
              </div>

              {transaction.blockNumber && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h2 className="text-sm font-medium text-secondary-500 dark:text-gray-400 mb-2">
                      Block
                    </h2>
                    <p className="text-secondary-900 dark:text-white">
                      {transaction.blockNumber.toLocaleString()}
                    </p>
                  </div>
                  <div>
                    <h2 className="text-sm font-medium text-secondary-500 dark:text-gray-400 mb-2">
                      Timestamp
                    </h2>
                    <p className="text-secondary-900 dark:text-white">
                      {formatTimestamp(transaction.timestamp)}
                    </p>
                  </div>
                </div>
              )}

              {transaction.confirmations > 0 && (
                <div>
                  <h2 className="text-sm font-medium text-secondary-500 dark:text-gray-400 mb-2">
                    Confirmations
                  </h2>
                  <div className="bg-gray-100 dark:bg-secondary-700 rounded-full h-2 overflow-hidden">
                    <div 
                      className="bg-success-500 h-full transition-all duration-500 ease-out"
                      style={{ width: `${Math.min((transaction.confirmations / 12) * 100, 100)}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-secondary-500 dark:text-gray-400 mt-2">
                    {transaction.confirmations} out of 12 confirmations
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Explorer;