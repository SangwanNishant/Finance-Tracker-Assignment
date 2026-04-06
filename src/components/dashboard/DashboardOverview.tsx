import React, { useMemo } from 'react';
import { useStore } from '../../store/useStore';
import { formatCurrency } from '../../lib/utils';
import { SummaryCard } from './SummaryCard';
import { Wallet, TrendingUp, TrendingDown } from 'lucide-react';
import { TimeChartWidget } from './TimeChartWidget';
import { CategoryChartWidget } from './CategoryChartWidget';
import { InsightsSection } from './InsightsSection';

export const DashboardOverview: React.FC = () => {
  const { transactions } = useStore();

  const { balance, income, expense } = useMemo(() => {
    return transactions.reduce(
      (acc, tx) => {
        if (tx.type === 'income') {
          acc.income += tx.amount;
          acc.balance += tx.amount;
        } else {
          // tx.amount is negative for expense
          acc.expense += Math.abs(tx.amount);
          acc.balance += tx.amount;
        }
        return acc;
      },
      { balance: 0, income: 0, expense: 0 }
    );
  }, [transactions]);

  return (
    <div className="flex flex-col gap-6 w-full">
      
      <InsightsSection />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <SummaryCard
          title="Total Balance"
          amount={formatCurrency(balance)}
          icon={Wallet}
          iconClassName="text-primary bg-primary/10"
        />
        <SummaryCard
          title="Total Income"
          amount={formatCurrency(income)}
          icon={TrendingUp}
          iconClassName="text-success bg-success/10"
        />
        <SummaryCard
          title="Total Expenses"
          amount={formatCurrency(expense)}
          icon={TrendingDown}
          iconClassName="text-destructive bg-destructive/10"
        />
      </div>
      
      {/* Charts Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <TimeChartWidget />
        <CategoryChartWidget />
      </div>
    </div>
  );
};
