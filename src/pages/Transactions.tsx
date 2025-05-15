import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Filter, Calendar, X } from 'lucide-react';
import TransactionList from '../components/transaction/TransactionList';
import { useWallet } from '../hooks/useWallet';
import { Transaction, TransactionType, TransactionStatus } from '../types';

const Transactions: React.FC = () => {
  const { transactions } = useWallet();
  const [filteredTransactions, setFilteredTransactions] = useState<Transaction[]>(transactions);
  const [searchTerm, setSearchTerm] = useState('');
  const [typeFilter, setTypeFilter] = useState<TransactionType | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<TransactionStatus | 'all'>('all');
  const [dateRange, setDateRange] = useState<{ start: string; end: string }>({
    start: '',
    end: new Date().toISOString().split('T')[0]
  });
  const navigate = useNavigate();

  useEffect(() => {
    let filtered = [...transactions];

    // Apply search filter
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      filtered = filtered.filter(tx =>
        tx.hash.toLowerCase().includes(searchLower) ||
        tx.fromAddress.toLowerCase().includes(searchLower) ||
        tx.toAddress.toLowerCase().includes(searchLower)
      );
    }

    // Apply type filter
    if (typeFilter !== 'all') {
      filtered = filtered.filter(tx => tx.type === typeFilter);
    }

    // Apply status filter
    if (statusFilter !== 'all') {
      filtered = filtered.filter(tx => tx.status === statusFilter);
    }

    // Apply date range filter
    if (dateRange.start || dateRange.end) {
      filtered = filtered.filter(tx => {
        const txDate = new Date(tx.timestamp);
        txDate.setHours(0, 0, 0, 0); // Normalize to start of day
        
        const start = dateRange.start ? new Date(dateRange.start) : new Date(0);
        start.setHours(0, 0, 0, 0);
        
        const end = dateRange.end ? new Date(dateRange.end) : new Date();
        end.setHours(23, 59, 59, 999);
        
        return txDate >= start && txDate <= end;
      });
    }

    // Always sort by newest first
    filtered.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());

    setFilteredTransactions(filtered);
  }, [transactions, searchTerm, typeFilter, statusFilter, dateRange]);

  const handleViewTransaction = (tx: Transaction) => {
    navigate(`/transaction/${tx.hash}`);
  };

  const clearFilters = () => {
    setSearchTerm('');
    setTypeFilter('all');
    setStatusFilter('all');
    setDateRange({ start: '', end: new Date().toISOString().split('T')[0] });
  };

  const hasActiveFilters = searchTerm || typeFilter !== 'all' || statusFilter !== 'all' || dateRange.start;

  return (
    <div className="bg-gray-50 dark:bg-secondary-900 min-h-[calc(100vh-64px)]">
      <div className="container-custom py-8">
        <div className="flex flex-col space-y-4 md:flex-row md:items-center md:justify-between md:space-y-0 mb-6">
          <h1 className="text-2xl font-bold text-secondary-900 dark:text-white">
            Transactions
          </h1>
          <div className="flex flex-wrap gap-4">
            {/* Search */}
            <div className="relative flex-grow md:flex-grow-0 md:w-64">
              <Search className="w-5 h-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-400 dark:text-gray-500" />
              <input
                type="text"
                placeholder="Search transactions..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input pl-10 w-full"
              />
            </div>

            {/* Type Filter */}
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value as TransactionType | 'all')}
              className="input"
            >
              <option value="all">All Types</option>
              <option value={TransactionType.SEND}>Sent</option>
              <option value={TransactionType.RECEIVE}>Received</option>
            </select>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as TransactionStatus | 'all')}
              className="input"
            >
              <option value="all">All Status</option>
              <option value={TransactionStatus.PENDING}>Pending</option>
              <option value={TransactionStatus.CONFIRMED}>Confirmed</option>
              <option value={TransactionStatus.FAILED}>Failed</option>
            </select>

            {/* Date Range */}
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Calendar className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-secondary-400 dark:text-gray-500" />
                <input
                  type="date"
                  value={dateRange.start}
                  onChange={(e) => setDateRange(prev => ({ ...prev, start: e.target.value }))}
                  max={dateRange.end}
                  className="input pl-10"
                />
              </div>
              <span className="text-secondary-500 dark:text-gray-400">to</span>
              <input
                type="date"
                value={dateRange.end}
                onChange={(e) => setDateRange(prev => ({ ...prev, end: e.target.value }))}
                min={dateRange.start}
                max={new Date().toISOString().split('T')[0]}
                className="input"
              />
            </div>

            {/* Clear Filters */}
            {hasActiveFilters && (
              <button
                onClick={clearFilters}
                className="btn btn-secondary flex items-center space-x-2 text-error-500 hover:text-error-600"
              >
                <X className="w-4 h-4" />
                <span>Clear Filters</span>
              </button>
            )}
          </div>
        </div>

        {filteredTransactions.length > 0 ? (
          <div className="card p-6">
            <TransactionList
              transactions={filteredTransactions}
              onViewTransaction={handleViewTransaction}
            />
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gray-100 dark:bg-secondary-800 flex items-center justify-center">
              <Filter className="w-8 h-8 text-secondary-400 dark:text-gray-500" />
            </div>
            <h3 className="text-lg font-medium text-secondary-900 dark:text-white mb-2">
              No transactions found
            </h3>
            <p className="text-secondary-500 dark:text-gray-400">
              {hasActiveFilters
                ? 'Try adjusting your filters or clear them to see all transactions'
                : 'Your transactions will appear here'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Transactions;