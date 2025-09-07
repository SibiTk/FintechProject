import React, { useState } from 'react';
import { ChevronDown, Settings, Users, CreditCard, BarChart3 } from 'lucide-react';

interface MenuDropdownProps {
  onMenuItemClick: (item: string) => void;
}

const MenuDropdown: React.FC<MenuDropdownProps> = ({ onMenuItemClick }) => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: 'account-management', label: 'Account Management', icon: Users },
    { id: 'fees-management', label: 'Fees Management', icon: CreditCard },
    { id: 'payment-wizard', label: 'Payment Wizard', icon: Settings },
    { id: 'real-time-transaction', label: 'Real-Time Transactions', icon: BarChart3 },
  ];

  const handleItemClick = (itemId: string) => {
    onMenuItemClick(itemId);
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-[#223649] hover:bg-[#314d68] px-4 py-2 rounded-lg transition-colors duration-200 flex items-center gap-2"
      >
        <Settings size={16} />
        Menu
        <ChevronDown size={16} className={`transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-56 bg-[#223649] border border-[#314d68] rounded-lg shadow-lg z-50">
          <div className="py-2">
            {menuItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => handleItemClick(item.id)}
                  className="w-full px-4 py-2 text-left hover:bg-[#314d68] transition-colors duration-200 flex items-center gap-3"
                >
                  <IconComponent size={16} />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default MenuDropdown;