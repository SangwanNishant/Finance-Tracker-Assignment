import React, { useMemo } from 'react';
import { useStore } from '../../store/useStore';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { format, parseISO } from 'date-fns';

export const TimeChartWidget: React.FC = () => {
  const { transactions } = useStore();

  const data = useMemo(() => {
    // Group transactions by date
    const grouped = transactions.reduce((acc, tx) => {
      const dateStr = tx.date; 
      if (!acc[dateStr]) {
        acc[dateStr] = { date: dateStr, income: 0, expense: 0, balance: 0 };
      }
      if (tx.type === 'income') {
        acc[dateStr].income += tx.amount;
      } else {
        acc[dateStr].expense += Math.abs(tx.amount);
      }
      return acc;
    }, {} as Record<string, any>);

    // Sort by date ascending and calculate cumulative balance
    const sortedDates = Object.values(grouped).sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
    
    let cumulative = 0;
    return sortedDates.map(day => {
      cumulative += day.income - day.expense;
      return {
        ...day,
        balance: cumulative,
        displayDate: format(parseISO(day.date), 'MMM dd')
      };
    });
  }, [transactions]);

  // CSS vars for charts can be annoying to extract natively in some setups, we hardcode fallback but prefer CSS vars if applied.
  return (
    <div className="lg:col-span-2 rounded-xl border bg-card text-card-foreground shadow-sm p-6 flex flex-col min-h-[350px]">
      <h3 className="font-semibold text-lg mb-6 tracking-tight">Balance History</h3>
      <div className="flex-1 w-full relative min-h-[250px]">
        {data.length === 0 ? (
          <div className="absolute inset-0 flex items-center justify-center text-muted-foreground">
            No data available
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorBalance" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="hsl(var(--primary))" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="hsl(var(--primary))" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
              <XAxis 
                dataKey="displayDate" 
                axisLine={false}
                tickLine={false}
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                dy={10}
              />
              <YAxis 
                axisLine={false}
                tickLine={false}
                tick={{ fill: 'hsl(var(--muted-foreground))', fontSize: 12 }}
                tickFormatter={(value) => `$${value}`}
              />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: 'hsl(var(--popover))', 
                  borderColor: 'hsl(var(--border))',
                  borderRadius: 'var(--radius)',
                  color: 'hsl(var(--popover-foreground))',
                  boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1), 0 2px 4px -2px rgb(0 0 0 / 0.1)',
                }}
                itemStyle={{ color: 'hsl(var(--popover-foreground))' }}
                formatter={(value: any) => [`$${Number(value).toFixed(2)}`, 'Balance']}
                labelStyle={{ color: 'hsl(var(--muted-foreground))', marginBottom: '4px' }}
              />
              <Area 
                type="monotone" 
                dataKey="balance" 
                stroke="hsl(var(--primary))" 
                strokeWidth={2}
                fillOpacity={1} 
                fill="url(#colorBalance)" 
                activeDot={{ r: 6, strokeWidth: 0, fill: 'hsl(var(--primary))' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};
