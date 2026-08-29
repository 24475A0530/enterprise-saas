// High-Performance Virtualized Data Grid Component for 100k+ Rows
import React, { useState } from 'react';

export interface DataGridVirtualizerProps<T> {
  rows: T[];
  rowHeight?: number;
  viewportHeight?: number;
  renderRow: (item: T, index: number) => React.ReactNode;
}

export function DataGridVirtualizer<T>({
  rows,
  rowHeight = 48,
  viewportHeight = 480,
  renderRow
}: DataGridVirtualizerProps<T>) {
  const [scrollTop, setScrollTop] = useState(0);

  const totalHeight = rows.length * rowHeight;
  const startIndex = Math.max(0, Math.floor(scrollTop / rowHeight) - 2);
  const endIndex = Math.min(rows.length - 1, Math.floor((scrollTop + viewportHeight) / rowHeight) + 2);

  const visibleRows = rows.slice(startIndex, endIndex + 1);

  return (
    <div
      onScroll={e => setScrollTop(e.currentTarget.scrollTop)}
      style={{ height: viewportHeight }}
      className="w-full overflow-y-auto rounded-xl border border-slate-800 bg-slate-950 relative"
    >
      <div style={{ height: totalHeight }} className="w-full relative">
        <div style={{ transform: `translateY(${startIndex * rowHeight}px)` }} className="absolute top-0 left-0 right-0">
          {visibleRows.map((row, idx) => (
            <div key={startIndex + idx} style={{ height: rowHeight }} className="border-b border-slate-800/60 flex items-center px-4">
              {renderRow(row, startIndex + idx)}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
