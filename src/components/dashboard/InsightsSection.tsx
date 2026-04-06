import React, { useMemo } from 'react';
import { useStore } from '../../store/useStore';
import { Lightbulb, TrendingUp, AlertTriangle, Wallet } from 'lucide-react';
import { formatCurrency } from '../../lib/utils';
import { isThisMonth, parseISO, differenceInCalendarMonths } from 'date-fns';

export const InsightsSection: React.FC = () => {
  const { transactions } = useStore();

  const insights = useMemo(() => {
    const expenses = transactions.filter(t => t.type === 'expense');
    
    // Insight 1: Highest spend category
    const categoryTotals = expenses.reduce((acc, tx) => {
      acc[tx.category] = (acc[tx.category] || 0) + Math.abs(tx.amount);
      return acc;
    }, {} as Record<string, number>);

    let highestCategory = { name: 'None', amount: 0 };
    Object.entries(categoryTotals).forEach(([name, amount]) => {
      if (amount > highestCategory.amount) {
        highestCategory = { name, amount };
      }
    });

    // Insight 2: Month over month spend comparison & Insight 3: Monthly Cash Flow
    let thisMonthSpend = 0;
    let lastMonthSpend = 0;
    let thisMonthIncome = 0;
    const today = new Date();

    transactions.forEach(tx => {
      const date = parseISO(tx.date);
      const isCurrentMonth = isThisMonth(date);
      
      if (tx.type === 'expense') {
        if (isCurrentMonth) {
          thisMonthSpend += Math.abs(tx.amount);
        } else if (differenceInCalendarMonths(today, date) === 1) {
          lastMonthSpend += Math.abs(tx.amount);
        }
      } else if (tx.type === 'income' && isCurrentMonth) {
        thisMonthIncome += Math.abs(tx.amount);
      }
    });

    const spendDiff = thisMonthSpend - lastMonthSpend;
    const spendIncrease = spendDiff > 0;
    
    const monthlyNetFlow = thisMonthIncome - thisMonthSpend;
    const isNetPositive = monthlyNetFlow >= 0;
    
    return {
      highestCategory,
      thisMonthSpend,
      lastMonthSpend,
      spendIncrease,
      spendDiff: Math.abs(spendDiff),
      monthlyNetFlow: Math.abs(monthlyNetFlow),
      isNetPositive
    };
  }, [transactions]);

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
      <div className="bg-primary/10 border border-primary/20 rounded-xl p-4 flex gap-4 items-start">
        <div className="bg-primary/20 p-2 rounded-lg text-primary mt-1">
          <Lightbulb className="w-5 h-5" />
        </div>
        <div>
          <h4 className="font-semibold text-primary/90 text-sm">Top Expense Category</h4>
          <p className="text-sm text-foreground mt-1">
            You've spent the most on <strong>{insights.highestCategory.name}</strong> at {formatCurrency(insights.highestCategory.amount)} total.
          </p>
        </div>
      </div>

      <div className={`border rounded-xl p-4 flex gap-4 items-start ${insights.spendIncrease ? 'bg-destructive/10 border-destructive/20' : 'bg-success/10 border-success/20'}`}>
        <div className={`p-2 rounded-lg mt-1 ${insights.spendIncrease ? 'bg-destructive/20 text-destructive' : 'bg-success/20 text-success'}`}>
          {insights.spendIncrease ? <AlertTriangle className="w-5 h-5" /> : <TrendingUp className="w-5 h-5" />}
        </div>
        <div>
          <h4 className={`font-semibold text-sm ${insights.spendIncrease ? 'text-destructive/90' : 'text-success/90'}`}>Monthly Comparison</h4>
          <p className="text-sm text-foreground mt-1">
            You've spent <strong>{formatCurrency(insights.spendDiff)} {insights.spendIncrease ? 'more' : 'less'}</strong> this month compared to last month.
          </p>
        </div>
      </div>

      <div className={`border rounded-xl p-4 flex gap-4 items-start ${insights.isNetPositive ? 'bg-success/10 border-success/20' : 'bg-destructive/10 border-destructive/20'}`}>
        <div className={`p-2 rounded-lg mt-1 ${insights.isNetPositive ? 'bg-success/20 text-success' : 'bg-destructive/20 text-destructive'}`}>
          <Wallet className="w-5 h-5" />
        </div>
        <div>
          <h4 className={`font-semibold text-sm ${insights.isNetPositive ? 'text-success/90' : 'text-destructive/90'}`}>Monthly Cash Flow</h4>
          <p className="text-sm text-foreground mt-1">
            You have a net <strong>{insights.isNetPositive ? 'gain' : 'loss'}</strong> of {formatCurrency(insights.monthlyNetFlow)} this month.
          </p>
        </div>
      </div>
    </div>
  );
};
