import React from 'react';
import { CreditCard, Send, Plus, FileText, Circle } from 'lucide-react';

interface SidebarProps {
  systemStatus: string;
  lastUpdated: Date;
  onQuickAction: (action: string) => void;
}

const Sidebar: React.FC<SidebarProps> = ({ systemStatus, lastUpdated, onQuickAction }) => {
  return (
    <div className="w-80 p-6 border-r border-[#314d68]">
      <h3 className="text-2xl font-bold mb-6">Quick Actions</h3>
      <div className="space-y-3 mb-8">
        <button
          onClick={() => onQuickAction('AddCustomer')}
          className="w-full bg-[#0c7ff2] hover:bg-[#0a6dd4] text-white font-bold py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
          
        >
          <Plus size={18} />
          Add Customer
        </button>
        <button
          onClick={() => onQuickAction('AddAccount')}
          className="w-full bg-[#0c7ff2] hover:bg-[#0a6dd4] text-white font-bold py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
        >
          <Plus size={18} />
          Add Account
        </button>
        <button
          onClick={() => onQuickAction('payment')}
          className="w-full bg-[#0c7ff2] hover:bg-[#0a6dd4] text-white font-bold py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
        >
          <CreditCard size={18} />
          Make Payment
        </button>
        <button
          onClick={() => onQuickAction('transfer')}
          className="w-full bg-[#0c7ff2] hover:bg-[#0a6dd4] text-white font-bold py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
        >
          <Send size={18} />
          Transfer
        </button>
        <button
          onClick={() => onQuickAction('addCard')}
          className="w-full bg-[#0c7ff2] hover:bg-[#0a6dd4] text-white font-bold py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
        >
          <Plus size={18} />
          Add Card
        </button>
        <button
          onClick={() => onQuickAction('reports')}
          className="w-full bg-[#0c7ff2] hover:bg-[#0a6dd4] text-white font-bold py-3 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center gap-2"
        >
          <FileText size={18} />
          View Reports
        </button>
      </div>

      <h3 className="text-lg font-bold mb-4">System Status</h3>
      <div className="flex items-center gap-4 mb-2">
        <div className="bg-[#223649] p-2 rounded-lg">
          <Circle className="text-green-500" size={24} />
        </div>
        <p className="flex-1">{systemStatus}</p>
      </div>
      <p className="text-[#90adcb] text-sm">
        Last updated {lastUpdated.getMinutes()} minutes ago
      </p>
    </div>
  );
};

export default Sidebar;