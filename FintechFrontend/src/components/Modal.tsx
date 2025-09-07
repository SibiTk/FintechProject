import React, { useState } from 'react';
import { X, FileText } from 'lucide-react';
import { ModalProps, PaymentData, TransferData, CustomerData, CardData, AccountData } from '../types';

const Modal: React.FC<ModalProps> = ({ 
  title, 
  onClose, 
  onPaymentSubmit, 
  onTransferSubmit, 
  onCardSubmit, 
  onCustomerSubmit, 
  onAccountSubmit 
}) => {
  const [paymentData, setPaymentData] = useState<PaymentData>({
    payment_id: '',
    from_account_id: '',
    to_account_id: '',
    payment_type: 'transfer',
    amount: '',
    currency: 'USD',
    status: 'pending',
    payment_method: 'bank_transfer',
    reference_number: '',
    external_reference: ''
  });

  const [transferData, setTransferData] = useState<TransferData>({
    transactionid: '',
    account_id: '',
    related_transaction_id: '',
    transaction_type: 'transfer',
    amount: '',
    currency: 'USD',
    status: 'pending',
    description: '',
    reference_number: '',
    posting_date: new Date().toISOString().split('T')[0]
  });

  const [customerData, setCustomerData] = useState<CustomerData>({
    customer_id: '',
    customer_number: '',
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    date_of_birth: '',
    status: '',
    kyc_status: '',
  });

  const [cardData, setCardData] = useState<CardData>({
    cardId: '',
    accountId: '',
    cardnumber: '',
    cardtype: 'debit',
    cardstatus: 'active',
    expirydate: '',
    dailylimit: '',
    monthlimit: '',
    pinattempts: '0'
  });

  const [accountData, setAccountData] = useState<AccountData>({
    accountId: '',
    customerId: '',
    accountNumber: '',
    accountType: '',
    currency: '',
    status: '',
    availableBalance: '',
    pendingBalance: '',
    creditLimit: '',
    lastTransactionAt: '',
  });

  const handleAccountSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (accountData.accountNumber && accountData.accountId && accountData.currency) {
      const finalAccountData = {
        ...accountData,
        accountId: accountData.accountId || `ACC_${Date.now()}`
      };
      onAccountSubmit(finalAccountData);
      onClose();
    }
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentData.amount && paymentData.from_account_id && paymentData.to_account_id) {
      const finalPaymentData = {
        ...paymentData,
        payment_id: paymentData.payment_id || `PAY_${Date.now()}`
      };
      onPaymentSubmit(finalPaymentData);
      onClose();
    }
  };

  const handleTransferSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (transferData.amount && transferData.account_id) {
      const finalTransferData = {
        ...transferData,
        transactionid: transferData.transactionid || `TXN_${Date.now()}`
      };
      onTransferSubmit(finalTransferData);
      onClose();
    }
  };

  const handleCustomerSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (customerData.customer_id && customerData.phone) {
      const finalCustomerData = {
        ...customerData,
        customer_id: customerData.customer_id || `CUST_${Date.now()}`
      };
      onCustomerSubmit(finalCustomerData);
      onClose();
    }
  };

  const handleCardSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (cardData.accountId && cardData.cardnumber) {
      const finalCardData = {
        ...cardData,
        cardId: cardData.cardId || `CARD_${Date.now()}`
      };
      onCardSubmit(finalCardData);
      onClose();
    }
  };

  const getModalTitle = () => {
    switch (title) {
      case 'AddCustomer': return 'Add Customer';
      case 'payment': return 'Make Payment';
      case 'transfer': return 'Transfer Money';
      case 'addCard': return 'Add New Card';
      case 'reports': return 'View Reports';
      case 'AddAccount': return 'Add Account';
      default: return title;
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-[#223649] p-6 rounded-lg w-[600px] max-w-[90vw] max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold">{getModalTitle()}</h2>
          <button onClick={onClose} className="text-[#90adcb] hover:text-white">
            <X size={24} />
          </button>
        </div>

        {title === 'AddAccount' && (
          <form onSubmit={handleAccountSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Account ID</label>
                <input
                  type="text"
                  value={accountData.accountId}
                  onChange={(e) => setAccountData({ ...accountData, accountId: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                  placeholder="Enter Account ID"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Customer ID</label>
                <input
                  type="text"
                  value={accountData.customerId}
                  onChange={(e) => setAccountData({ ...accountData, customerId: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                  placeholder="Enter Customer ID"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Account Number</label>
                <input
                  type="text"
                  value={accountData.accountNumber}
                  onChange={(e) => {
                    const input = e.target.value;
                    if (/^\d{0,16}$/.test(input)) {
                      setAccountData({ ...accountData, accountNumber: input });
                    }
                  }}
                  onBlur={() => {
                    if (accountData.accountNumber.length !== 16) {
                      alert('Account number must be exactly 16 digits.');
                    }
                  }}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                  placeholder="e.g. 1234567890123456"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Account Type</label>
                <input
                  type="text"
                  value={accountData.accountType}
                  onChange={(e) => setAccountData({ ...accountData, accountType: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                  placeholder="e.g. SAVINGS or CURRENT"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Currency</label>
                <input
                  type="text"
                  value={accountData.currency}
                  onChange={(e) => setAccountData({ ...accountData, currency: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                  placeholder="e.g. 356"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Status</label>
                <select
                  value={accountData.status}
                  onChange={(e) => setAccountData({ ...accountData, status: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                >
                  <option value="ACTIVE">Active</option>
                  <option value="INACTIVE">Inactive</option>
                  <option value="CLOSED">Closed</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Available Balance</label>
                <input
                  type="number"
                  value={accountData.availableBalance}
                  onChange={(e) => setAccountData({ ...accountData, availableBalance: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                  placeholder="e.g. 1000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Pending Balance</label>
                <input
                  type="number"
                  value={accountData.pendingBalance}
                  onChange={(e) => setAccountData({ ...accountData, pendingBalance: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                  placeholder="e.g. 500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Credit Limit</label>
                <input
                  type="text"
                  value={accountData.creditLimit}
                  onChange={(e) => setAccountData({ ...accountData, creditLimit: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                  placeholder="e.g. 50000"
                />
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 bg-[#314d68] hover:bg-[#3d5a7a] text-white py-2 px-4 rounded transition-colors duration-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 bg-[#0c7ff2] hover:bg-[#0a6dd4] text-white py-2 px-4 rounded transition-colors duration-200"
              >
                Create New Account
              </button>
            </div>
          </form>
        )}

        {title === 'AddCustomer' && (
          <form onSubmit={handleCustomerSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Customer ID</label>
                <input
                  type="text"
                  value={customerData.customer_id}
                  onChange={(e) => setCustomerData({ ...customerData, customer_id: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                  placeholder="Enter Customer ID"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Customer Number</label>
                <input
                  type="text"
                  value={customerData.customer_number}
                  onChange={(e) => setCustomerData({ ...customerData, customer_number: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                  placeholder="Enter Customer Number"
                  required
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">First Name *</label>
                <input
                  type="text"
                  value={customerData.first_name}
                  onChange={(e) => setCustomerData({ ...customerData, first_name: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                  placeholder="Enter First Name"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Last Name *</label>
                <input
                  type="text"
                  value={customerData.last_name}
                  onChange={(e) => setCustomerData({ ...customerData, last_name: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                  placeholder="Enter Last Name"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Email *</label>
                <input
                  type="email"
                  value={customerData.email}
                  onChange={(e) => setCustomerData({ ...customerData, email: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                  placeholder="Enter Your Email"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Phone Number *</label>
                <input
                  type="tel"
                  value={customerData.phone}
                  onChange={(e) => setCustomerData({ ...customerData, phone: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                  placeholder="9789470508"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Status</label>
                <select
                  value={customerData.status}
                  onChange={(e) => setCustomerData({ ...customerData, status: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                >
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                  <option value="failed">Failed</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Date of Birth *</label>
                <input
                  type="date"
                  value={customerData.date_of_birth}
                  onChange={(e) => setCustomerData({ ...customerData, date_of_birth: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">KYC Status</label>
                <select
                  value={customerData.kyc_status}
                  onChange={(e) => setCustomerData({ ...customerData, kyc_status: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                >
                  <option value="Active">Active</option>
                  <option value="In Progress">In Progress</option>
                  <option value="failed">Failed</option>
                </select>
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 bg-[#314d68] hover:bg-[#3d5a7a] text-white py-2 px-4 rounded transition-colors duration-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 bg-[#0c7ff2] hover:bg-[#0a6dd4] text-white py-2 px-4 rounded transition-colors duration-200"
              >
                Create Customer Account
              </button>
            </div>
          </form>
        )}

        {title === 'payment' && (
          <form onSubmit={handlePaymentSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Payment ID</label>
                <input
                  type="text"
                  value={paymentData.payment_id}
                  onChange={(e) => setPaymentData({ ...paymentData, payment_id: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                  placeholder="Enter the Payment ID"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">From Account ID *</label>
                <input
                  type="text"
                  value={paymentData.from_account_id}
                  onChange={(e) => setPaymentData({ ...paymentData, from_account_id: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                  placeholder="Source account ID"
                  required
                />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">To Account ID *</label>
                <input
                  type="text"
                  value={paymentData.to_account_id}
                  onChange={(e) => setPaymentData({ ...paymentData, to_account_id: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                  placeholder="Destination account ID"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Payment Type</label>
                <select
                  value={paymentData.payment_type}
                  onChange={(e) => setPaymentData({ ...paymentData, payment_type: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                >
                  <option value="transfer">Transfer</option>
                  <option value="payment">Payment</option>
                  <option value="refund">Refund</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Amount *</label>
                <input
                  type="number"
                  step="0.01"
                  value={paymentData.amount}
                  onChange={(e) => setPaymentData({ ...paymentData, amount: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                  placeholder="0.00"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Currency</label>
                <select
                  value={paymentData.currency}
                  onChange={(e) => setPaymentData({ ...paymentData, currency: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                >
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="GBP">GBP</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Status</label>
                <select
                  value={paymentData.status}
                  onChange={(e) => setPaymentData({ ...paymentData, status: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                >
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                  <option value="failed">Failed</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Payment Method</label>
                <select
                  value={paymentData.payment_method}
                  onChange={(e) => setPaymentData({ ...paymentData, payment_method: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                >
                  <option value="bank_transfer">Bank Transfer</option>
                  <option value="credit_card">Credit Card</option>
                  <option value="debit_card">Debit Card</option>
                  <option value="digital_wallet">Digital Wallet</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Reference Number</label>
                <input
                  type="text"
                  value={paymentData.reference_number}
                  onChange={(e) => setPaymentData({ ...paymentData, reference_number: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                  placeholder="Internal reference"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">External Reference</label>
                <input
                  type="text"
                  value={paymentData.external_reference}
                  onChange={(e) => setPaymentData({ ...paymentData, external_reference: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                  placeholder="External reference"
                />
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 bg-[#314d68] hover:bg-[#3d5a7a] text-white py-2 px-4 rounded transition-colors duration-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 bg-[#0c7ff2] hover:bg-[#0a6dd4] text-white py-2 px-4 rounded transition-colors duration-200"
              >
                Create Payment
              </button>
            </div>
          </form>
        )}

        {title === 'transfer' && (
          <form onSubmit={handleTransferSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Transaction ID</label>
                <input
                  type="text"
                  value={transferData.transactionid}
                  onChange={(e) => setTransferData({ ...transferData, transactionid: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                  placeholder="Enter Transaction Id"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Account ID *</label>
                <input
                  type="text"
                  value={transferData.account_id}
                  onChange={(e) => setTransferData({ ...transferData, account_id: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                  placeholder="Account ID"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Related Transaction ID</label>
                <input
                  type="text"
                  value={transferData.related_transaction_id}
                  onChange={(e) => setTransferData({ ...transferData, related_transaction_id: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                  placeholder="Related transaction ID"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Transaction Type</label>
                <select
                  value={transferData.transaction_type}
                  onChange={(e) => setTransferData({ ...transferData, transaction_type: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                >
                  <option value="transfer">Transfer</option>
                  <option value="deposit">Deposit</option>
                  <option value="withdrawal">Withdrawal</option>
                  <option value="fee">Fee</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Amount *</label>
                <input
                  type="number"
                  step="0.01"
                  value={transferData.amount}
                  onChange={(e) => setTransferData({ ...transferData, amount: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                  placeholder="Enter Amount"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Currency</label>
                <select
                  value={transferData.currency}
                  onChange={(e) => setTransferData({ ...transferData, currency: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                >
                  <option value="USD">USD</option>
                  <option value="EUR">EUR</option>
                  <option value="GBP">GBP</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Status</label>
                <select
                  value={transferData.status}
                  onChange={(e) => setTransferData({ ...transferData, status: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                >
                  <option value="pending">Pending</option>
                  <option value="completed">Completed</option>
                  <option value="failed">Failed</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Posting Date</label>
                <input
                  type="date"
                  value={transferData.posting_date}
                  onChange={(e) => setTransferData({ ...transferData, posting_date: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Description</label>
              <textarea
                value={transferData.description}
                onChange={(e) => setTransferData({ ...transferData, description: e.target.value })}
                className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                placeholder="Transfer description"
                rows={3}
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Reference Number</label>
              <input
                type="text"
                value={transferData.reference_number}
                onChange={(e) => setTransferData({ ...transferData, reference_number: e.target.value })}
                className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                placeholder="Reference number"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 bg-[#314d68] hover:bg-[#3d5a7a] text-white py-2 px-4 rounded transition-colors duration-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 bg-[#0c7ff2] hover:bg-[#0a6dd4] text-white py-2 px-4 rounded transition-colors duration-200"
              >
                Create Transfer
              </button>
            </div>
          </form>
        )}

        {title === 'addCard' && (
          <form onSubmit={handleCardSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Card ID</label>
                <input
                  type="text"
                  value={cardData.cardId}
                  onChange={(e) => setCardData({ ...cardData, cardId: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                  placeholder="Enter the Card ID"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Account ID *</label>
                <input
                  type="text"
                  value={cardData.accountId}
                  onChange={(e) => setCardData({ ...cardData, accountId: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                  placeholder="Account ID"
                  required
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Card Number *</label>
                <input
                  type="text"
                  value={cardData.cardnumber}
                  onChange={(e) => {
                    const input = e.target.value.replace(/\D/g, '');
                    if (input.length <= 16) {
                      setCardData({ ...cardData, cardnumber: input });
                    }
                  }}
                  onBlur={() => {
                    if (cardData.cardnumber.length !== 16) {
                      alert('Card number must be exactly 16 digits.');
                    }
                  }}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                  placeholder="1234567890123456"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Card Type</label>
                <select
                  value={cardData.cardtype}
                  onChange={(e) => setCardData({ ...cardData, cardtype: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                >
                  <option value="debit">Debit</option>
                  <option value="credit">Credit</option>
                  <option value="prepaid">Prepaid</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Card Status</label>
                <select
                  value={cardData.cardstatus}
                  onChange={(e) => setCardData({ ...cardData, cardstatus: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                >
                  <option value="active">Active</option>
                  <option value="blocked">Blocked</option>
                  <option value="expired">Expired</option>
                  <option value="pending">Pending</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Expiry Date</label>
                <input
                  type="month"
                  value={cardData.expirydate}
                  onChange={(e) => setCardData({ ...cardData, expirydate: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-1">Daily Limit</label>
                <input
                  type="number"
                  step="0.01"
                  value={cardData.dailylimit}
                  onChange={(e) => setCardData({ ...cardData, dailylimit: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                  placeholder="1000.00"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Monthly Limit</label>
                <input
                  type="number"
                  step="0.01"
                  value={cardData.monthlylimit}
                  onChange={(e) => setCardData({ ...cardData, monthlylimit: e.target.value })}
                  className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                  placeholder="10000.00"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">PIN Attempts</label>
              <input
                type="number"
                value={cardData.pinattempts}
                onChange={(e) => setCardData({ ...cardData, pinattempts: e.target.value })}
                className="w-full bg-[#101a23] border border-[#314d68] rounded px-3 py-2 text-white"
                placeholder="0"
              />
            </div>

            <div className="flex gap-3 pt-4">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 bg-[#314d68] hover:bg-[#3d5a7a] text-white py-2 px-4 rounded transition-colors duration-200"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 bg-[#0c7ff2] hover:bg-[#0a6dd4] text-white py-2 px-4 rounded transition-colors duration-200"
              >
                Add Card
              </button>
            </div>
          </form>
        )}

        {title === 'reports' && (
          <div className="text-center py-8">
            <FileText size={48} className="mx-auto mb-4 text-[#90adcb]" />
            <p className="text-[#90adcb] mb-4">Reports and analytics feature</p>
            <button
              onClick={onClose}
              className="bg-[#0c7ff2] hover:bg-[#0a6dd4] text-white py-2 px-6 rounded transition-colors duration-200"
            >
              Close
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Modal;