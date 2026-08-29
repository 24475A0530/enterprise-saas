// Enterprise Multidimensional Pivot Table & Cross-Tabulation Grid
import React, { useState, useMemo } from 'react';

export interface PivotDimensionConfig {
  rowField: string;
  colField: string;
  valField: string;
  aggregation: 'sum' | 'count' | 'avg' | 'min' | 'max';
}

export interface PivotTableProps {
  data: Record<string, any>[];
  config?: PivotDimensionConfig;
}

export const PivotTable: React.FC<PivotTableProps> = ({
  data,
  config = { rowField: 'department', colField: 'status', valField: 'amount', aggregation: 'sum' }
}) => {
  const [activeConfig, setActiveConfig] = useState<PivotDimensionConfig>(config);

  const pivotGrid = useMemo(() => {
    const rows = Array.from(new Set(data.map(d => String(d[activeConfig.rowField] || 'Unassigned')))).sort();
    const cols = Array.from(new Set(data.map(d => String(d[activeConfig.colField] || 'Unassigned')))).sort();

    const matrix: Record<string, Record<string, number>> = {};
    rows.forEach(r => {
      matrix[r] = {};
      cols.forEach(c => {
        const matching = data.filter(d => String(d[activeConfig.rowField] || 'Unassigned') === r && String(d[activeConfig.colField] || 'Unassigned') === c);
        const values = matching.map(m => Number(m[activeConfig.valField]) || 0);

        if (activeConfig.aggregation === 'sum') {
          matrix[r][c] = values.reduce((a, b) => a + b, 0);
        } else if (activeConfig.aggregation === 'count') {
          matrix[r][c] = matching.length;
        } else if (activeConfig.aggregation === 'avg') {
          matrix[r][c] = values.length ? Number((values.reduce((a, b) => a + b, 0) / values.length).toFixed(1)) : 0;
        } else if (activeConfig.aggregation === 'max') {
          matrix[r][c] = values.length ? Math.max(...values) : 0;
        } else {
          matrix[r][c] = values.length ? Math.min(...values) : 0;
        }
      });
    });

    return { rows, cols, matrix };
  }, [data, activeConfig]);

  return (
    <div className="rounded-xl border border-slate-800 bg-slate-900 p-6 text-slate-200">
      <div className="flex items-center justify-between mb-4 border-b border-slate-800 pb-3">
        <h4 className="text-base font-bold text-white">Multidimensional Pivot Matrix</h4>
        <div className="text-xs text-slate-400 font-mono">
          Rows: {activeConfig.rowField} &bull; Columns: {activeConfig.colField} &bull; Agg: {activeConfig.aggregation.toUpperCase()}
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-xs text-left border-collapse">
          <thead>
            <tr className="bg-slate-950 border-b border-slate-800">
              <th className="p-3 font-semibold text-slate-400 uppercase">{activeConfig.rowField}</th>
              {pivotGrid.cols.map(c => (
                <th key={c} className="p-3 font-semibold text-slate-400 text-right uppercase">{c}</th>
              ))}
              <th className="p-3 font-bold text-emerald-400 text-right uppercase">Total</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 font-mono">
            {pivotGrid.rows.map(r => {
              const rowSum = pivotGrid.cols.reduce((sum, c) => sum + (pivotGrid.matrix[r][c] || 0), 0);
              return (
                <tr key={r} className="hover:bg-slate-800/40">
                  <td className="p-3 font-semibold text-white font-sans">{r}</td>
                  {pivotGrid.cols.map(c => (
                    <td key={c} className="p-3 text-right text-slate-300">
                      {pivotGrid.matrix[r][c]?.toLocaleString()}
                    </td>
                  ))}
                  <td className="p-3 text-right font-bold text-emerald-400">
                    {rowSum.toLocaleString()}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};
