// Comparison Card with Sparkline Placeholder and Target Goal Progress
import React from 'react';

export interface MetricGoalData {
  metricName: string;
  currentValue: number;
  targetValue: number;
  unit: string;
}

export const MetricComparisonCard: React.FC<{ goal: MetricGoalData }> = ({ goal }) => {
  const pct = Math.min(100, Math.round((goal.currentValue / goal.targetValue) * 100));

  return (
    <div className="p-6 rounded-xl border border-slate-800 bg-slate-900 text-slate-100">
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">{goal.metricName}</span>
        <span className="text-xs font-mono font-bold text-emerald-400">{pct}% of Goal</span>
      </div>

      <div className="flex items-baseline justify-between mb-4">
        <div className="text-2xl font-extrabold text-white">{goal.unit}{goal.currentValue.toLocaleString()}</div>
        <div className="text-xs text-slate-400">Target: {goal.unit}{goal.targetValue.toLocaleString()}</div>
      </div>

      <div className="w-full h-2 rounded-full bg-slate-950 border border-slate-800 overflow-hidden">
        <div style={{ width: `${pct}%` }} className="h-full bg-emerald-500 rounded-full" />
      </div>
    </div>
  );
};
