import React from 'react';
import { DashboardMetrics } from '../types';
import { formatCurrency } from '../utils';

interface BalanceTrendProps {
  metrics: DashboardMetrics;
}

const BalanceTrend: React.FC<BalanceTrendProps> = ({ metrics }) => {
  return (
    <div className="mb-8">
      <h3 className="text-lg font-bold mb-4">Balance Trend</h3>
      <div className="bg-[#223649] border border-[#314d68] rounded-lg p-6">
        <p className="text-base font-medium mb-2">Balance Trend</p>
        <p className="text-3xl font-bold mb-2">{formatCurrency(metrics.totalBalance)}</p>
        <div className="flex gap-2 mb-4">
          <span className="text-[#90adcb]">Last 90 Days</span>
          <span className="text-green-500">+{metrics.balanceChange}%</span>
        </div>
        {/* Chart container */}
        <div className="h-80 bg-[#223649] rounded border border-[#314d68] flex items-center justify-center">
          <div className="w-full max-w-xl flex flex-col items-center">
            <p className="text-[#90adcb] text-sm mb-2">Chart visualization</p>
            <iframe
              src="http://localhost:3000/public/question/b60ec2f9-5cdd-46ca-9fcb-0ea59877ff6e"
              height="250"
              width="100%"
              className="rounded"

              style={{
                backgroundColor: '#2',
                minWidth: 0,
                border: 'none'
              }}
              allowTransparency={true}
              title="Balance Trend Chart"
              frameBorder={0}
            />
          </div>
        </div>
        <div className="flex justify-around mt-4">
          <button className="text-[#90adcb] hover:text-white transition-colors">7D</button>
          <button className="text-[#90adcb] hover:text-white transition-colors">30D</button>
          <button className="text-white">90D</button>
        </div>
      </div>
    </div>
  );
};

export default BalanceTrend;
