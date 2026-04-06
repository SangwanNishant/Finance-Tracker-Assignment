import React, { useMemo } from 'react';
import { useStore } from '../../store/useStore';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from 'recharts';

// A dynamic palette handling variable categories
const COLORS = [
  'hsl(221.2 83.2% 53.3%)', // primary blue
  'hsl(142 71% 45%)',      // success green
  'hsl(0 84.2% 60.2%)',    // destructive red
  'hsl(47.9 95.8% 53.1%)', // yellow
  'hsl(283 39% 53%)',      // purple
  'hsl(199 89% 48%)',      // light blue
  'hsl(20.5 90.2% 48.2%)', // orange
  'hsl(333 71% 51%)',      // pink
];

export const CategoryChartWidget: React.FC = () => {
  const { transactions } = useStore();

  const data = useMemo(() => {
    // We only care about expenses for the breakdown
    const expenses = transactions.filter(tx => tx.type === 'expense');
    
    const grouped = expenses.reduce((acc, tx) => {
      acc[tx.category] = (acc[tx.category] || 0) + Math.abs(tx.amount);
      return acc;
    }, {} as Record<string, number>);

    return Object.entries(grouped)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value); // largest first
  }, [transactions]);

  return (
    <div className="rounded-xl border bg-card text-card-foreground shadow-sm p-6 flex flex-col min-h-[350px]">
      <h3 className="font-semibold text-lg mb-2 tracking-tight">Expenses by Category</h3>
      <div className="flex-1 w-full relative min-h-[250px] mt-4">
        {data.length === 0 ? (
          <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
            No expenses recorded
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data}
                cx="50%"
                cy="45%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
                stroke="hsl(var(--card))"
                strokeWidth={2}
              >
                {data.map((_, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <RechartsTooltip 
                formatter={(value: any) => `$${Number(value).toFixed(2)}`}
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--popover))', 
                  borderColor: 'hsl(var(--border))',
                  borderRadius: 'var(--radius)',
                  color: 'hsl(var(--popover-foreground))',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)',
                }}
                itemStyle={{ color: 'hsl(var(--popover-foreground))' }}
              />
              <Legend 
                verticalAlign="bottom" 
                height={36} 
                iconType="circle"
                wrapperStyle={{ fontSize: '12px', paddingTop: '20px' }}
              />
            </PieChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};
