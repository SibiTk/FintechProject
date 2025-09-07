import React, { useState, useRef, useEffect } from 'react';
import { 
  Menu, 
  X, 
  Users, 
  DollarSign, 
  Zap, 
  Activity,
  ChevronDown
} from 'lucide-react';

interface MenuDropdownProps {
  onMenuItemClick: (item: string) => void;
}

const MenuDropdown: React.FC<MenuDropdownProps> = ({ onMenuItemClick }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const menuItems = [
    {
      id: 'account-management',
      label: 'Account Management',
      icon: Users,
      description: 'Manage user accounts and permissions'
    },
    {
      id: 'fees-management',
      label: 'Fees Management',
      icon: DollarSign,
      description: 'Configure and manage transaction fees'
    },
    {
      id: 'payment-wizard',
      label: 'Payment Wizard',
      icon: Zap,
      description: 'Guided payment creation process'
    },
    {
      id: 'real-time-transaction',
      label: 'Real Time Transaction',
      icon: Activity,
      description: 'Monitor live transaction activity'
    }
  ];

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleMenuItemClick = (itemId: string) => {
    onMenuItemClick(itemId);
    setIsOpen(false);
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="bg-[#223649] hover:bg-[#314d68] px-4 py-2 rounded-lg transition-colors duration-200 flex items-center gap-2 text-white"
      >
        <Menu className="w-4 h-4" />
        <span className="hidden sm:inline">Menu</span>
        <ChevronDown className={`w-4 h-4 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-2 w-80 bg-[#223649] border border-[#314d68] rounded-lg shadow-xl z-50 overflow-hidden">
          <div className="p-4 border-b border-[#314d68]">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-white">Management Tools</h3>
              <button
                onClick={() => setIsOpen(false)}
                className="text-[#90adcb] hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
          
          <div className="py-2">
            {menuItems.map((item) => {
              const IconComponent = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => handleMenuItemClick(item.id)}
                  className="w-full px-4 py-3 text-left hover:bg-[#314d68] transition-colors duration-200 flex items-start gap-3"
                >
                  <div className="bg-[#0c7ff2]/20 p-2 rounded-lg mt-0.5">
                    <IconComponent className="w-4 h-4 text-[#0c7ff2]" />
                  </div>
                  <div className="flex-1">
                    <div className="text-white font-medium">{item.label}</div>
                    <div className="text-[#90adcb] text-sm mt-1">{item.description}</div>
                  </div>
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