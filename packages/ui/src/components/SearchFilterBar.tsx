// Enterprise Dynamic Search Filter Bar with Filter Chips & Presets
import React, { useState } from 'react';

export interface FilterPreset {
  id: string;
  name: string;
  criteria: Record<string, any>;
}

export interface SearchFilterBarProps {
  onSearch?: (term: string) => void;
  onPresetSelect?: (preset: FilterPreset) => void;
  presets?: FilterPreset[];
  placeholder?: string;
}

export const SearchFilterBar: React.FC<SearchFilterBarProps> = ({
  onSearch,
  onPresetSelect,
  presets = [
    { id: '1', name: 'High Priority', criteria: { priority: 'HIGH' } },
    { id: '2', name: 'Created This Week', criteria: { timeframe: 'this_week' } },
    { id: '3', name: 'Assigned to Me', criteria: { assignee: 'current_user' } }
  ],
  placeholder = 'Search records, entities, or keys...'
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activePreset, setActivePreset] = useState<string | null>(null);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearch) onSearch(searchTerm);
  };

  const handleSelectPreset = (preset: FilterPreset) => {
    setActivePreset(preset.id);
    if (onPresetSelect) onPresetSelect(preset);
  };

  return (
    <div className="w-full space-y-3">
      <form onSubmit={handleSearchSubmit} className="flex gap-2">
        <div className="relative flex-1">
          <input
            type="text"
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
            placeholder={placeholder}
            className="w-full px-4 py-2.5 rounded-lg bg-slate-950 border border-slate-800 text-sm text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500"
          />
        </div>
        <button
          type="submit"
          className="px-5 py-2.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white text-xs font-semibold shadow border border-slate-700 transition-colors"
        >
          Search
        </button>
      </form>

      <div className="flex items-center gap-2 overflow-x-auto text-xs">
        <span className="text-slate-500 font-medium mr-1">Quick Filters:</span>
        {presets.map(p => (
          <button
            key={p.id}
            onClick={() => handleSelectPreset(p)}
            className={`px-3 py-1 rounded-full border transition-colors ${activePreset === p.id ? 'bg-emerald-950 text-emerald-300 border-emerald-700' : 'bg-slate-900 text-slate-400 border-slate-800 hover:text-white'}`}
          >
            {p.name}
          </button>
        ))}
      </div>
    </div>
  );
};
