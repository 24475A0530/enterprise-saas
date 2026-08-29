// Accessible Multi-Select Dropdown with Chip Tags & Search Filter
import React, { useState } from 'react';

export interface MultiSelectOption {
  value: string;
  label: string;
}

export interface MultiSelectProps {
  options: MultiSelectOption[];
  selectedValues?: string[];
  onChange?: (values: string[]) => void;
  placeholder?: string;
}

export const MultiSelect: React.FC<MultiSelectProps> = ({
  options,
  selectedValues = [],
  onChange,
  placeholder = 'Select options...'
}) => {
  const [selected, setSelected] = useState<string[]>(selectedValues);
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');

  const toggleOption = (val: string) => {
    const next = selected.includes(val) ? selected.filter(x => x !== val) : [...selected, val];
    setSelected(next);
    if (onChange) onChange(next);
  };

  const filtered = options.filter(o => o.label.toLowerCase().includes(query.toLowerCase()));

  return (
    <div className="relative w-full">
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="min-h-[42px] p-2 rounded-lg bg-slate-950 border border-slate-800 cursor-pointer flex flex-wrap gap-1.5 items-center"
      >
        {selected.length === 0 ? (
          <span className="text-sm text-slate-500">{placeholder}</span>
        ) : (
          selected.map(val => {
            const opt = options.find(o => o.value === val);
            return (
              <span key={val} className="px-2 py-0.5 rounded text-xs bg-slate-800 text-emerald-400 border border-slate-700 flex items-center gap-1">
                {opt?.label || val}
                <button
                  onClick={(e) => { e.stopPropagation(); toggleOption(val); }}
                  className="hover:text-white"
                >
                  &times;
                </button>
              </span>
            );
          })
        )}
      </div>

      {isOpen && (
        <div className="absolute z-50 mt-1 w-full rounded-lg bg-slate-900 border border-slate-800 shadow-2xl max-h-60 overflow-y-auto p-2">
          <input
            type="text"
            value={query}
            onChange={e => setQuery(e.target.value)}
            placeholder="Search..."
            className="w-full px-3 py-1.5 text-xs rounded bg-slate-950 border border-slate-800 text-white mb-2 focus:outline-none"
          />
          {filtered.map(opt => (
            <div
              key={opt.value}
              onClick={() => toggleOption(opt.value)}
              className={`px-3 py-2 text-xs rounded cursor-pointer flex items-center justify-between ${selected.includes(opt.value) ? 'bg-emerald-950/60 text-emerald-300 font-semibold' : 'text-slate-300 hover:bg-slate-800'}`}
            >
              <span>{opt.label}</span>
              {selected.includes(opt.value) && <span>✓</span>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
