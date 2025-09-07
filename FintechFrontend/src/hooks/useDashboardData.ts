import { useState, useEffect } from 'react';
import { Transaction, DashboardMetrics } from '../types';
import { PaymentAPI, PaymentData } from '../payment';
import { TransferAPI, TransferData } from '../transaction';
import { CustomerAPI, CustomerData } from '../Customer';
import { AccountAPI, AccountData } from '../accounts';
import { CardAPI, CardData } from '../card';
import { apiBaseUrl } from '../utils';

export const useDashboardData = () => {
  const [metrics, setMetrics] = useState<DashboardMetrics>({
    totalBalance: 12540,
    balanceChange: 2.3,
    activeCards: 3,
    blockedCards: 2,
    pendingTransactions: 2,
    pendingAmount: 2450.00
  });

  const [transactions, setTransactions] = useState<Transaction[]>([
    { id: '1', time: '10:30 AM', type: 'Payment', amount: 150.00, status: 'Completed' },
    { id: '2', time: '11:45 AM', type: 'Transfer', amount: 200.00, status: 'Pending' },
    { id: '3', time: '12:15 PM', type: 'Payment', amount: 75.00, status: 'Completed' },
    { id: '4', time: '01:30 PM', type: 'Transfer', amount: 500.00, status: 'Completed' },
    { id: '5', time: '02:45 PM', type: 'Payment', amount: 125.00, status: 'Pending' }
  ]);

  const [systemStatus, setSystemStatus] = useState('All Systems Operational');
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);

  const fetchDashboardData = async () => {
    try {
      setIsRefreshing(true);
      const response = await fetch(`${apiBaseUrl}/dashboard`);
      if (response.ok) {
        const data = await response.json();
        setMetrics(data.metrics);
        setTransactions(data.transactions);
      }
    } catch (error) {
      console.log('Using mock data - connect to Go backend:', error);
    } finally {
      setIsRefreshing(false);
      setLastUpdated(new Date());
    }
  };

  const createPayment = async (paymentData: PaymentData) => {
    try {
      const newPayment = await PaymentAPI.createPayment(paymentData);
      
      const newTransaction: Transaction = {
        id: newPayment.payment_id,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: 'Payment',
        amount: newPayment.amount,
        status: newPayment.status as 'Completed' | 'Pending' | 'Failed'
      };
      setTransactions(prev => [newTransaction, ...prev]);
      
      setMetrics(prev => ({
        ...prev,
        totalBalance: prev.totalBalance - newPayment.amount,
        pendingTransactions: prev.pendingTransactions + 1
      }));
    } catch (error) {
      console.log('Mock payment creation:', error);
      const newTransaction: Transaction = {
        id: paymentData.payment_id,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: 'Payment',
        amount: parseFloat(paymentData.amount),
        status: 'Pending'
      };
      setTransactions(prev => [newTransaction, ...prev]);
    }
  };

  const createTransfer = async (transferData: TransferData) => {
    try {
      const newTransfer = await TransferAPI.createTransfer(transferData);
      
      const newTransaction: Transaction = {
        id: newTransfer.transactionid,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: 'Transfer',
        amount: newTransfer.amount,
        status: newTransfer.status as 'Completed' | 'Pending' | 'Failed'
      };
      setTransactions(prev => [newTransaction, ...prev]);
      
      setMetrics(prev => ({
        ...prev,
        totalBalance: prev.totalBalance - newTransfer.amount,
        pendingTransactions: prev.pendingTransactions + 1
      }));
    } catch (error) {
      console.log('Mock transfer creation:', error);
      const newTransaction: Transaction = {
        id: transferData.transactionid,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        type: 'Transfer',
        amount: parseFloat(transferData.amount),
        status: 'Pending'
      };
      setTransactions(prev => [newTransaction, ...prev]);
    }
  };

  const createCard = async (cardData: CardData) => {
    try {
      await CardAPI.createCard(cardData);
      setMetrics(prev => ({
        ...prev,
        activeCards: prev.activeCards + 1
      }));
    } catch (error) {
      console.log('Mock card creation:', error);
      setMetrics(prev => ({
        ...prev,
        activeCards: prev.activeCards + 1
      }));
    }
  };

  const createCustomer = async (customerData: CustomerData) => {
    try {
      await CustomerAPI.createCustomer(customerData);
    } catch (error) {
      console.error('Mock customer creation:', error);
    }
  };

  const createAccount = async (accountData: AccountData) => {
    try {
      await AccountAPI.createAccount(accountData);
    } catch (error) {
      console.error('Mock Account creation:', error);
    }
  };

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() < 0.3) {
        setTransactions(prev => prev.map(transaction => {
          if (transaction.status === 'Pending' && Math.random() < 0.5) {
            return { ...transaction, status: 'Completed' as const };
          }
          return transaction;
        }));
      }
      setLastUpdated(new Date());
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return {
    metrics,
    transactions,
    systemStatus,
    lastUpdated,
    isRefreshing,
    fetchDashboardData,
    createPayment,
    createTransfer,
    createCard,
    createCustomer,
    createAccount
  };
};