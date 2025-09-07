import React, { useState } from 'react';
import { RefreshCw } from 'lucide-react';
import MenuDropdown from './MenuDropdown';

type DashboardType = 'account-management' | 'payment-wizard' | 'real-time-transaction' | null;

interface MetabaseModalProps {
  show: boolean;
  onClose: () => void;
  dashboardType: DashboardType;
}

const MetabaseModal: React.FC<MetabaseModalProps> = ({ show, onClose, dashboardType }) => {
  if (!show || !dashboardType) return null;

  const getSrc = () => {
    switch (dashboardType) {
      case 'account-management':
        return "http://localhost:3000/public/question/e692c847-e5a1-4ee3-94c3-32018f7a505a";
      case 'payment-wizard':
        return "http://localhost:3000/public/question/bd164806-aa6c-4b02-88c2-05b2182f0c97";
      case 'real-time-transaction':
        return "http://localhost:3000/public/question/242656ba-5b86-45d2-a83b-02e82f2a16cd"; 
      default:
        return "";
    }
  };

  const getTitle = () => {
    switch (dashboardType) {
      case 'account-management':
        return "Account Management Dashboard";
      case 'payment-wizard':
        return "Payment Wizard Dashboard";
      case 'real-time-transaction':
        return "Real-Time Transaction Dashboard";
      default:
        return "";
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-60">
      <div className="relative bg-[#223649] rounded-lg shadow-lg w-[90vw] max-w-4xl p-2 pointer-events-auto">
        <button
          className="absolute top-2 right-2 text-white hover:text-[#90adcb] text-2xl"
          onClick={onClose}
          aria-label="Close modal"
        >
          &times;
        </button>
        <iframe
          src={getSrc()}
          title={getTitle()}
          width="100%"
          height="600"
          className="pointer-events-none"
          style={{
            backgroundColor: "#223649",
            border: "none",
            borderRadius: "12px",
          }}
          allowTransparency={true}
        />
      </div>
    </div>
  );
};

interface DashboardHeaderProps {
  onMenuItemClick: (item: string) => void;
  onRefresh: () => void;
  isRefreshing: boolean;
}

const DashboardHeader: React.FC<DashboardHeaderProps> = ({
  onMenuItemClick,
  onRefresh,
  isRefreshing,
}) => {
  const [showMetabase, setShowMetabase] = useState(false);
  const [currentDashboard, setCurrentDashboard] = useState<DashboardType>(null);

  const handleMenuItemClick = (itemId: string) => {
    onMenuItemClick(itemId);

    if (itemId === 'account-management') {
      setCurrentDashboard('account-management');
      setShowMetabase(true);
    } else if (itemId === 'payment-wizard') {
      setCurrentDashboard('payment-wizard');
      setShowMetabase(true);
    } else if (itemId === 'real-time-transaction') {
      setCurrentDashboard('real-time-transaction');
      setShowMetabase(true);
    }
  };

  const closeModal = () => {
    setShowMetabase(false);
    setCurrentDashboard(null);
  };

  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <div className="flex items-center gap-3">
          <MenuDropdown onMenuItemClick={handleMenuItemClick} />
          <button
            onClick={onRefresh}
            disabled={isRefreshing}
            className="bg-[#223649] hover:bg-[#314d68] px-4 py-2 rounded-lg transition-colors duration-200 flex items-center gap-2"
          >
            <RefreshCw className={`w-4 h-4 ${isRefreshing ? 'animate-spin' : ''}`} />
            Refresh
          </button>
        </div>
      </div>

      <MetabaseModal
        show={showMetabase}
        onClose={closeModal}
        dashboardType={currentDashboard}
      />
    </>
  );
};

export default DashboardHeader;
