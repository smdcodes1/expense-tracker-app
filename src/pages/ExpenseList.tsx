import React from 'react';
import { Expense } from '../types';
import { Trash2, Coffee, Plane, Ticket, ShoppingBag, ShoppingCart, HelpCircle } from 'lucide-react';
import { Card, Button } from '../components/ui/UI';
import { ExpenseCategory } from '../types';

interface ExpenseListProps {
  expenses: Expense[];
  onDelete: (id: string) => void;
  isLoading: boolean;
}

const getCategoryIcon = (category: string) => {
  switch (category) {
    case ExpenseCategory.FOOD: return <Coffee className="w-5 h-5 text-orange-500" />;
    case ExpenseCategory.TRAVEL: return <Plane className="w-5 h-5 text-blue-500" />;
    case ExpenseCategory.OUTING: return <Ticket className="w-5 h-5 text-purple-500" />;
    case ExpenseCategory.SHOPPING: return <ShoppingBag className="w-5 h-5 text-pink-500" />;
    case ExpenseCategory.GROCERY: return <ShoppingCart className="w-5 h-5 text-green-500" />;
    default: return <HelpCircle className="w-5 h-5 text-gray-500" />;
  }
};

const ExpenseList: React.FC<ExpenseListProps> = ({ expenses, onDelete, isLoading }) => {
  if (isLoading) {
    return (
      <Card>
        <div className="flex justify-center items-center h-40 text-gray-400">
          Loading expenses...
        </div>
      </Card>
    );
  }

  if (expenses.length === 0) {
    return (
      <Card>
        <div className="text-center py-8 text-gray-500">
          <p>No expenses recorded yet.</p>
          <p className="text-sm">Add one to get started!</p>
        </div>
      </Card>
    );
  }

  return (
    <Card className="overflow-hidden p-0">
      <div className="p-6 pb-4 border-b border-gray-100">
        <h2 className="text-lg font-semibold text-gray-900">Recent Transactions</h2>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left text-sm text-gray-600">
          <thead className="bg-gray-50 text-xs uppercase text-gray-500">
            <tr>
              <th className="px-6 py-3 font-semibold">Category</th>
              <th className="px-6 py-3 font-semibold">Title</th>
              <th className="px-6 py-3 font-semibold">Date</th>
              <th className="px-6 py-3 font-semibold text-right">Amount</th>
              <th className="px-6 py-3 font-semibold text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-100">
            {expenses.map((expense) => (
              <tr key={expense.id} className="hover:bg-gray-50/50 transition-colors">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-gray-100 rounded-full">
                      {getCategoryIcon(expense.category)}
                    </div>
                    <span className="font-medium text-gray-900 hidden sm:inline-block">
                      {expense.category}
                    </span>
                  </div>
                </td>
                <td className="px-6 py-4 font-medium text-gray-900">{expense.title}</td>
                <td className="px-6 py-4 whitespace-nowrap">{expense.date}</td>
                <td className="px-6 py-4 text-right font-semibold text-gray-900">
                  RS{Number(expense.amount).toFixed(2)}
                </td>
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => onDelete(expense.id)}
                    className="text-gray-400 hover:text-red-500 transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-5 h-5 cursor-pointer" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};

export default ExpenseList;
