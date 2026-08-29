// Enterprise Metric Comparison & Trend Visualizer
import React from 'react';

export interface ComparisonMetricData {
  title: string;
  currentPeriodValue: number;
  previousPeriodValue: number;
  unitPrefix?: string;
  unitSuffix?: string;
  format?: 'currency' | 'number' | 'percentage';
}

export const MetricComparisonWidget: React.FC<{ data: ComparisonMetricData }> = ({ data }) => {
  const delta = data.currentPeriodValue - data.previousPeriodValue;
  const pctChange = data.previousPeriodValue !== 0 ? (delta / data.previousPeriodValue) * 100 : 0;
  const isPositive = delta >= 0;

  const formatVal = (num: number) => {
    if (data.format === 'currency') return '$' + num.toLocaleString('en-US', { minimumFractionDigits: 2 });
    if (data.format === 'percentage') return num.toFixed(1) + '%';
    return num.toLocaleString();
  };

  return (
    <div className="p-6 rounded-xl border border-slate-800 bg-slate-900 text-slate-100 shadow-sm">
      <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">{data.title}</div>
      <div className="flex items-baseline justify-between">
        <h3 className="text-2xl font-bold text-white">{formatVal(data.currentPeriodValue)}</h3>
        <span className={`text-xs font-semibold px-2.5 py-0.5 rounded-full border ${isPositive ? 'bg-emerald-950 text-emerald-400 border-emerald-800' : 'bg-rose-950 text-rose-400 border-rose-800'}`}>
          {isPositive ? '▲ +' : '▼ '}{pctChange.toFixed(1)}%
        </span>
      </div>
      <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
        <span>Previous Period:</span>
        <span className="font-mono text-slate-300">{formatVal(data.previousPeriodValue)}</span>
      </div>
    </div>
  );
};
