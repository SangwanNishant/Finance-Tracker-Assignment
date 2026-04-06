import React from 'react';
import { cn } from '../../lib/utils';
import type { LucideIcon } from 'lucide-react';

interface SummaryCardProps {
  title: string;
  amount: number | string;
  icon: LucideIcon;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  className?: string;
  iconClassName?: string;
}

export const SummaryCard: React.FC<SummaryCardProps> = ({
  title,
  amount,
  icon: Icon,
  trend,
  className,
  iconClassName,
}) => {
  return (
    <div className={cn("rounded-xl border bg-card text-card-foreground shadow-sm p-6 flex flex-col gap-4", className)}>
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-muted-foreground tracking-tight">{title}</p>
        <div className={cn("p-2 rounded-lg bg-secondary", iconClassName)}>
          <Icon className="w-5 h-5" />
        </div>
      </div>
      <div>
        <h3 className="text-2xl sm:text-3xl font-bold">{amount}</h3>
        {trend && (
          <p className={cn("text-xs font-medium mt-1 flex items-center", trend.isPositive ? "text-success" : "text-destructive")}>
            {trend.isPositive ? '+' : '-'}{Math.abs(trend.value)}% from last month
          </p>
        )}
      </div>
    </div>
  );
};
