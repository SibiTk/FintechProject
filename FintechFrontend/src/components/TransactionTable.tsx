import React from 'react';
import { Transaction } from '../types';
import { formatCurrency, getStatusColor } from '../utils';

interface TransactionTableProps {
  transactions: Transaction[];
}

const TransactionTable: React.FC<TransactionTableProps> = ({ transactions }) => {
  return (
    <div>
      <h3 className="text-lg font-bold mb-4">Real-Time Transaction Stream</h3>
      <div className="bg-[#101a23] border border-[#314d68] rounded-lg overflow-hidden">
        <table className="w-full">
          <thead className="bg-[#182634]">
            <tr>
              <th className="px-4 py-3 text-left text-sm font-medium">Time</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Type</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Amount</th>
              <th className="px-4 py-3 text-left text-sm font-medium">Status</th>
            </tr>
          </thead>
          <tbody>
            {transactions.map((transaction) => (
              <tr key={transaction.id} className="border-t border-[#314d68] hover:bg-[#182634]/50 transition-colors duration-200">
                <td className="px-4 py-4 text-[#90adcb]">{transaction.time}</td>
                <td className="px-4 py-4 text-[#90adcb]">{transaction.type}</td>
                <td className="px-4 py-4 text-[#90adcb]">{formatCurrency(transaction.amount)}</td>
                <td className="px-4 py-4">
                  <span className={`px-3 py-1 rounded text-white text-sm ${getStatusColor(transaction.status)}`}>
                    {transaction.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionTable;