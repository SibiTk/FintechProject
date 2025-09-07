export const formatCurrency = (amount: number): string => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
};

export const getStatusColor = (status: string): string => {
  switch (status) {
    case 'Completed': return 'bg-green-600';
    case 'Pending': return 'bg-yellow-600';
    case 'Failed': return 'bg-red-600';
    default: return 'bg-[#223649]';
  }
};

export const apiBaseUrl = 'http://localhost:80/api';