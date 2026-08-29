// Enterprise Dual-Calendar Date Range Picker Component
import React, { useState } from 'react';

export interface DateRange {
  startDate: Date | null;
  endDate: Date | null;
}

export interface DateRangePickerProps {
  initialRange?: DateRange;
  onApply?: (range: DateRange) => void;
}

export const DateRangePicker: React.FC<DateRangePickerProps> = ({
  initialRange = { startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), endDate: new Date() },
  onApply
}) => {
  const [range, setRange] = useState<DateRange>(initialRange);
  const [isOpen, setIsOpen] = useState(false);

  const presets = [
    { label: 'Today', days: 0 },
    { label: 'Last 7 Days', days: 7 },
    { label: 'Last 30 Days', days: 30 },
    { label: 'Last Quarter (90 Days)', days: 90 },
    { label: 'Year to Date', days: 365 }
  ];

  const applyPreset = (days: number) => {
    const end = new Date();
    const start = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
    const newRange = { startDate: start, endDate: end };
    setRange(newRange);
    if (onApply) onApply(newRange);
    setIsOpen(false);
  };

  return (
    <div className="relative inline-block text-left">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="px-4 py-2 rounded-lg bg-slate-900 border border-slate-800 text-xs font-medium text-slate-200 hover:bg-slate-800 flex items-center gap-2"
      >
        <span>📅</span>
        <span>
          {range.startDate ? range.startDate.toLocaleDateString() : 'Start'} &mdash; {range.endDate ? range.endDate.toLocaleDateString() : 'End'}
        </span>
      </button>

      {isOpen && (
        <div className="absolute right-0 z-50 mt-2 w-72 rounded-xl bg-slate-900 border border-slate-800 p-4 shadow-2xl space-y-2">
          <div className="text-xs font-bold text-slate-400 uppercase mb-2">Preset Horizons</div>
          <div className="space-y-1">
            {presets.map(p => (
              <button
                key={p.label}
                onClick={() => applyPreset(p.days)}
                className="w-full text-left px-3 py-1.5 text-xs rounded hover:bg-slate-800 text-slate-300 hover:text-white"
              >
                {p.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
