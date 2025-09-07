export interface Transaction {
  id: string;
  time: string;
  type: 'Payment' | 'Transfer';
  amount: number;
  status: 'Completed' | 'Pending' | 'Failed';
}

export interface DashboardMetrics {
  totalBalance: number;
  balanceChange: number;
  activeCards: number;
  blockedCards: number;
  pendingTransactions: number;
  pendingAmount: number;
}

export interface ModalProps {
  title: string;
  onClose: () => void;
  onPaymentSubmit: (data: PaymentData) => void;
  onTransferSubmit: (data: TransferData) => void;
  onCardSubmit: (data: CardData) => void;
  onCustomerSubmit: (data: CustomerData) => void;
  onAccountSubmit: (data: AccountData) => void;
}

// Re-export types from other modules for convenience
export type { PaymentData } from './payment';
export type { TransferData } from './transaction';
export type { CustomerData } from './Customer';
export type { AccountData } from './accounts';
export type { CardData } from './card';