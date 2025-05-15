import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';
import { Transaction, TransactionStatus, TransactionType } from '../../types';
import { formatAddress, formatTimestamp, getCurrencyByNetwork, getTransactionStatus } from '../../lib/utils';
import { groupTransactionsByDate } from '../../lib/utils';

interface TransactionListProps {
  transactions: Transaction[];
  onViewTransaction?: (tx: Transaction) => void;
  limit?: number;
}

const TransactionList: React.FC<TransactionListProps> = ({ 
  transactions, 
  onViewTransaction,
  limit 
}) => {
  const displayTransactions = limit ? transactions.slice(0, limit) : transactions;
  const groupedTransactions = groupTransactionsByDate(displayTransactions);
  
  if (transactions.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-secondary-500 dark:text-gray-400">No transactions found</p>
      </div>
    );
  }
  
  return (
    <div className="space-y-6">
      {Object.entries(groupedTransactions).map(([date, txs]) => (
        <div key={date}>
          <h3 className="text-sm font-medium text-secondary-500 dark:text-gray-400 mb-3">{date}</h3>
          <div className="space-y-3">
            {txs.map((tx) => {
              const isSend = tx.type === TransactionType.SEND;
              const status = getTransactionStatus(tx.status);
              const currency = getCurrencyByNetwork(tx.network);
              
              return (
                <div 
                  key={tx.id}
                  className="card p-4 hover:bg-gray-50 dark:hover:bg-secondary-800/70 cursor-pointer transition-colors"
                  onClick={() => onViewTransaction && onViewTransaction(tx)}
                  role="button"
                  tabIndex={0}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      onViewTransaction && onViewTransaction(tx);
                    }
                  }}
                >
                  <div className="flex items-center">
                    <div className={`p-2 rounded-full mr-3 ${isSend ? 'bg-error-50 dark:bg-error-500/10' : 'bg-success-50 dark:bg-success-500/10'}`}>
                      {isSend ? (
                        <ArrowUpRight className={`w-5 h-5 ${isSend ? 'text-error-500' : 'text-success-500'}`} />
                      ) : (
                        <ArrowDownRight className={`w-5 h-5 ${isSend ? 'text-error-500' : 'text-success-500'}`} />
                      )}
                    </div>
                    
                    <div className="flex-grow">
                      <div className="flex justify-between">
                        <span className="font-medium text-secondary-900 dark:text-white">
                          {isSend ? 'Sent' : 'Received'} {currency}
                        </span>
                        <span className={`font-medium ${isSend ? 'text-error-500' : 'text-success-500'}`}>
                          {isSend ? '-' : '+'}{tx.amount} {currency}
                        </span>
                      </div>
                      
                      <div className="flex justify-between mt-1">
                        <div className="text-xs text-secondary-500 dark:text-gray-400">
                          {isSend 
                            ? `To: ${formatAddress(tx.toAddress)}` 
                            : `From: ${formatAddress(tx.fromAddress)}`
                          }
                          <span className="mx-1">•</span>
                          <span className={status.color}>{status.label}</span>
                          {tx.confirmations > 0 && (
                            <>
                              <span className="mx-1">•</span>
                              <span>{tx.confirmations} confirmation{tx.confirmations !== 1 ? 's' : ''}</span>
                            </>
                          )}
                        </div>
                        <span className="text-xs text-secondary-500 dark:text-gray-400">
                          {formatTimestamp(tx.timestamp)}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TransactionList;