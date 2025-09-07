import React from 'react';
import { TrendingUp } from 'lucide-react';
import { DashboardMetrics } from '../types';
import { formatCurrency } from '../utils';

interface MetricsCardsProps {
  metrics: DashboardMetrics;
}

const MetricsCards: React.FC<MetricsCardsProps> = ({ metrics }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
      <div className="bg-[#223649] p-6 rounded-lg hover:bg-[#2a3f56] transition-colors duration-200">
        <p className="text-base font-medium mb-2">Total Balance</p>
        <p className="text-2xl font-bold mb-2">{formatCurrency(metrics.totalBalance)}</p>
        <p className="text-green-500 flex items-center gap-1">
          <TrendingUp size={16} />
          +{metrics.balanceChange}%
        </p>
      </div>
      <div className="bg-[#223649] p-6 rounded-lg hover:bg-[#2a3f56] transition-colors duration-200">
        <p className="text-base font-medium mb-2">Active Cards</p>
        <p className="text-2xl font-bold mb-2">{metrics.activeCards}</p>
        <p className="text-[#90adcb]">{metrics.blockedCards} blocked</p>
      </div>
      <div className="bg-[#223649] p-6 rounded-lg hover:bg-[#2a3f56] transition-colors duration-200">
        <p className="text-base font-medium mb-2">Pending Transactions</p>
        <p className="text-2xl font-bold mb-2">{metrics.pendingTransactions}</p>
        <p className="text-[#90adcb]">{formatCurrency(metrics.pendingAmount)}</p>
      </div>
    </div>
  );
};

export default MetricsCards;