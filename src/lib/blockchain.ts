import { ethers } from 'ethers';
import { Network, Transaction, TransactionStatus, TransactionType, WalletType, TransactionDetails } from '../types';

// Get Ethereum provider
export const getEthereumProvider = async () => {
  if (typeof window.ethereum !== 'undefined') {
    return new ethers.BrowserProvider(window.ethereum);
  }
  throw new Error('MetaMask not installed');
};

// Get wallet balance
export const getBalance = async (address: string, network: Network, type: WalletType): Promise<string> => {
  try {
    if (type === WalletType.ETHEREUM) {
      const provider = await getEthereumProvider();
      const balance = await provider.getBalance(address);
      return ethers.formatEther(balance);
    }
    throw new Error('Unsupported wallet type');
  } catch (error) {
    console.error('Failed to get balance:', error);
    throw error;
  }
};

// Get transaction history (limited to last 50 transactions)
export const getTransactionHistory = async (address: string, network: Network): Promise<Transaction[]> => {
  try {
    const provider = await getEthereumProvider();
    const latestBlock = await provider.getBlockNumber();
    const transactions: Transaction[] = [];
    
    // Fetch the last 50 blocks initially
    let currentBlock = latestBlock;
    let count = 0;
    
    while (count < 50 && currentBlock > 0) {
      const block = await provider.getBlock(currentBlock, true);
      if (!block || !block.transactions) {
        currentBlock--;
        continue;
      }
      
      // Filter transactions involving our address
      for (const tx of block.transactions) {
        if (count >= 50) break;
        
        if (tx.from.toLowerCase() === address.toLowerCase() || 
            (tx.to && tx.to.toLowerCase() === address.toLowerCase())) {
          
          const receipt = await provider.getTransactionReceipt(tx.hash);
          if (!receipt) continue;
          
          const transaction: Transaction = {
            id: tx.hash,
            amount: ethers.formatEther(tx.value),
            fromAddress: tx.from,
            toAddress: tx.to || '',
            type: tx.from.toLowerCase() === address.toLowerCase() ? TransactionType.SEND : TransactionType.RECEIVE,
            network,
            timestamp: new Date(Number(block.timestamp) * 1000),
            status: receipt.status ? TransactionStatus.CONFIRMED : TransactionStatus.FAILED,
            hash: tx.hash,
            walletId: address,
            blockNumber: receipt.blockNumber,
            gasUsed: receipt.gasUsed.toString(),
            effectiveGasPrice: receipt.effectiveGasPrice.toString(),
            confirmations: latestBlock - receipt.blockNumber
          };
          
          transactions.push(transaction);
          count++;
        }
      }
      
      currentBlock--;
    }
    
    return transactions.sort((a, b) => b.timestamp.getTime() - a.timestamp.getTime());
  } catch (error) {
    console.error('Failed to get transaction history:', error);
    throw error;
  }
};

// Get transaction details
export const getTransactionDetails = async (hash: string): Promise<TransactionDetails> => {
  try {
    const provider = await getEthereumProvider();
    const tx = await provider.getTransaction(hash);
    const receipt = await provider.getTransactionReceipt(hash);
    const block = await provider.getBlock(tx?.blockNumber || 0);
    
    if (!tx || !receipt || !block) {
      throw new Error('Transaction not found');
    }
    
    const latestBlock = await provider.getBlockNumber();
    
    return {
      hash: tx.hash,
      blockNumber: receipt.blockNumber,
      timestamp: new Date(Number(block.timestamp) * 1000),
      from: tx.from,
      to: tx.to || '',
      value: ethers.formatEther(tx.value),
      gasUsed: receipt.gasUsed.toString(),
      effectiveGasPrice: receipt.effectiveGasPrice.toString(),
      fee: Number(ethers.formatEther(receipt.gasUsed * receipt.effectiveGasPrice)),
      status: receipt.status ? TransactionStatus.CONFIRMED : TransactionStatus.FAILED,
      confirmations: latestBlock - receipt.blockNumber
    };
  } catch (error) {
    console.error('Failed to get transaction details:', error);
    throw error;
  }
};

// Send transaction
export const sendTransaction = async (
  from: string,
  to: string,
  amount: string,
  network: Network
): Promise<string> => {
  try {
    const provider = await getEthereumProvider();
    const signer = await provider.getSigner();
    
    const tx = await signer.sendTransaction({
      to,
      value: ethers.parseEther(amount)
    });
    
    return tx.hash;
  } catch (error) {
    console.error('Failed to send transaction:', error);
    throw error;
  }
};