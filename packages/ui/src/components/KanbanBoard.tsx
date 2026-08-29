// Full Drag-Ready Kanban Board View with Multi-Column Swimlanes
import React, { useState } from 'react';

export interface KanbanCardItem {
  id: string;
  title: string;
  priority: 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';
  assignee: string;
  tags: string[];
}

export interface KanbanColumnDef {
  id: string;
  title: string;
  cards: KanbanCardItem[];
}

export const KanbanBoard: React.FC<{ initialColumns: KanbanColumnDef[] }> = ({ initialColumns }) => {
  const [columns, setColumns] = useState<KanbanColumnDef[]>(initialColumns);

  const priorityColors = {
    LOW: 'bg-blue-950 text-blue-400 border-blue-800',
    MEDIUM: 'bg-emerald-950 text-emerald-400 border-emerald-800',
    HIGH: 'bg-amber-950 text-amber-400 border-amber-800',
    CRITICAL: 'bg-rose-950 text-rose-400 border-rose-800'
  };

  return (
    <div className="flex gap-6 overflow-x-auto pb-4">
      {columns.map(col => (
        <div key={col.id} className="w-80 flex-shrink-0 rounded-xl border border-slate-800 bg-slate-900/90 p-4">
          <div className="flex items-center justify-between mb-3 border-b border-slate-800 pb-2">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-300">{col.title}</h4>
            <span className="px-2 py-0.5 rounded-full bg-slate-800 text-[10px] text-slate-400 font-semibold">{col.cards.length}</span>
          </div>

          <div className="space-y-3">
            {col.cards.map(card => (
              <div key={card.id} className="rounded-lg border border-slate-800 bg-slate-950 p-3.5 shadow hover:border-slate-700 transition-colors">
                <div className="text-xs font-semibold text-white">{card.title}</div>
                <div className="mt-3 flex items-center justify-between">
                  <span className={`px-2 py-0.5 rounded text-[10px] font-semibold border ${priorityColors[card.priority]}`}>
                    {card.priority}
                  </span>
                  <span className="text-[10px] text-slate-400">{card.assignee}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};
