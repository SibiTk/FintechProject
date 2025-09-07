import React, { useState } from 'react';
import Sidebar from './components/Sidebar';
import DashboardHeader from './components/DashboardHeader';
import MetricsCards from './components/MetricsCards';
import BalanceTrend from './components/BalanceTrend';
import TransactionTable from './components/TransactionTable';
import Modal from './components/Modal';
import { useDashboardData } from './hooks/useDashboardData';

const App: React.FC = () => {
  const [showModal, setShowModal] = useState<string | null>(null);
  
  const {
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
  } = useDashboardData();

  const handleMenuItemClick = (item: string) => {
    console.log('Menu item clicked:', item);
    switch (item) {
      case 'account-management':
        // Handle account management
        break;
      case 'fees-management':
        // Handle fees management
        break;
      case 'payment-wizard':
        // Handle payment wizard
        break;
      case 'real-time-transaction':
        // Handle real-time transaction view
        break;
      default:
        break;
    }
  };

  const handleQuickAction = (action: string) => {
    setShowModal(action);
  };

  return (
    <div className="min-h-screen bg-[#101a23] text-white font-['Inter']">
      <div className="flex h-full">
        <Sidebar
          systemStatus={systemStatus}
          lastUpdated={lastUpdated}
          onQuickAction={handleQuickAction}
        />

        <div className="flex-1 p-6">
          <DashboardHeader
            onMenuItemClick={handleMenuItemClick}
            onRefresh={() => {
              fetchDashboardData();
            }}
            isRefreshing={isRefreshing}
          />

          <MetricsCards metrics={metrics} />
          <BalanceTrend metrics={metrics} />
          <TransactionTable transactions={transactions} />
        </div>
      </div>

      {showModal && (
        <Modal
          title={showModal}
          onClose={() => setShowModal(null)}
          onPaymentSubmit={createPayment}
          onTransferSubmit={createTransfer}
          onCardSubmit={createCard}
          onCustomerSubmit={createCustomer}
          onAccountSubmit={createAccount}
        />
      )}
    </div>
  );
};

export default App;