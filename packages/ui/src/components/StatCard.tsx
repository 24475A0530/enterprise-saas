import React from 'react';
import { cn } from '../utils';

export interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  isPositive?: boolean;
  icon?: React.ReactNode;
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({ title, value, change, isPositive, icon, className }) => {
  return (
    <div className={cn("p-6 bg-slate-900 border border-slate-800 rounded-xl shadow-sm text-slate-100", className)}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slate-400">{title}</span>
        {icon && <div className="p-2 bg-slate-800 rounded-lg text-emerald-400">{icon}</div>}
      </div>
      <div className="mt-4 flex items-baseline justify-between">
        <h3 className="text-2xl font-bold tracking-tight text-white">{value}</h3>
        {change && (
          <span className={cn("text-xs font-semibold px-2 py-0.5 rounded", isPositive ? "bg-emerald-950 text-emerald-400 border border-emerald-800" : "bg-rose-950 text-rose-400 border border-rose-800")}>
            {change}
          </span>
        )}
      </div>
    </div>
  );
};
