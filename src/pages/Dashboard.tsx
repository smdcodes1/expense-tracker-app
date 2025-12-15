import React, { useMemo } from 'react';
import { Expense } from '../types';
import ExpenseChart from '../components/ExpenseChart';
import { Card } from '../components/ui/UI';
import { Wallet, TrendingUp, Calendar } from 'lucide-react';

interface DashboardProps {
  expenses: Expense[];
}

const Dashboard: React.FC<DashboardProps> = ({ expenses }) => {
  const stats = useMemo(() => {
    const total = expenses.reduce((acc, curr) => acc + Number(curr.amount), 0);
    
    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    
    const thisMonthTotal = expenses
      .filter(e => {
        const d = new Date(e.date);
        return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
      })
      .reduce((acc, curr) => acc + Number(curr.amount), 0);

    const averagePerTx = expenses.length > 0 ? total / expenses.length : 0;

    return { total, thisMonthTotal, averagePerTx };
  }, [expenses]);

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 border-none text-white">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-blue-100 text-sm font-medium">Total Spent</p>
              <h3 className="text-2xl font-bold mt-1">RS{stats.total.toFixed(2)}</h3>
            </div>
            <div className="p-3 bg-white/20 rounded-lg">
              <Wallet className="w-6 h-6 text-white" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">This Month</p>
              <h3 className="text-2xl font-bold mt-1 text-gray-900">RS{stats.thisMonthTotal.toFixed(2)}</h3>
            </div>
            <div className="p-3 bg-green-50 rounded-lg">
              <Calendar className="w-6 h-6 text-green-600" />
            </div>
          </div>
        </Card>

        <Card>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500 text-sm font-medium">Avg. Transaction</p>
              <h3 className="text-2xl font-bold mt-1 text-gray-900">RS{stats.averagePerTx.toFixed(2)}</h3>
            </div>
            <div className="p-3 bg-purple-50 rounded-lg">
              <TrendingUp className="w-6 h-6 text-purple-600" />
            </div>
          </div>
        </Card>
      </div>

      {/* Chart */}
      <ExpenseChart expenses={expenses} />
    </div>
  );
};

export default Dashboard;
