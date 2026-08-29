// Enterprise Interactive Gantt Timeline Widget
import React, { useState } from 'react';

export interface GanttTaskItem {
  id: string;
  title: string;
  startDay: number; // 1-30
  durationDays: number;
  progressPct: number;
  assigneeName: string;
  isMilestone?: boolean;
}

export interface GanttChartProps {
  tasks: GanttTaskItem[];
  totalDays?: number;
}

export const GanttChart: React.FC<GanttChartProps> = ({ tasks, totalDays = 30 }) => {
  const [hoveredTaskId, setHoveredTaskId] = useState<string | null>(null);

  const days = Array.from({ length: totalDays }, (_, i) => i + 1);

  return (
    <div className="w-full overflow-x-auto rounded-xl border border-slate-800 bg-slate-900 p-6 text-slate-200">
      <div className="flex items-center justify-between mb-4">
        <h4 className="text-base font-bold text-white">Project Sprint Gantt Schedule</h4>
        <div className="text-xs text-slate-400">Timeline Horizon: 30-Day Sprint Cycle</div>
      </div>

      <div className="min-w-[800px]">
        {/* Timeline Header */}
        <div className="grid grid-cols-12 border-b border-slate-800 pb-2 text-xs font-semibold text-slate-400">
          <div className="col-span-4">Task Name & Assignee</div>
          <div className="col-span-8 grid grid-cols-10 text-center">
            {['W1-D1', 'W1-D3', 'W1-D5', 'W2-D1', 'W2-D3', 'W2-D5', 'W3-D1', 'W3-D3', 'W4-D1', 'W4-D5'].map(d => (
              <span key={d}>{d}</span>
            ))}
          </div>
        </div>

        {/* Task Rows */}
        <div className="divide-y divide-slate-800/60 mt-2">
          {tasks.map(task => (
            <div
              key={task.id}
              onMouseEnter={() => setHoveredTaskId(task.id)}
              onMouseLeave={() => setHoveredTaskId(null)}
              className={`grid grid-cols-12 items-center py-2.5 transition-colors ${hoveredTaskId === task.id ? 'bg-slate-800/40' : ''}`}
            >
              <div className="col-span-4 pr-4">
                <div className="text-xs font-semibold text-white truncate">{task.title}</div>
                <div className="text-[10px] text-slate-400">{task.assigneeName} &bull; {task.progressPct}% done</div>
              </div>
              <div className="col-span-8 relative h-6 bg-slate-950/60 rounded-md border border-slate-800/80">
                <div
                  style={{
                    left: `${(task.startDay / totalDays) * 100}%`,
                    width: `${Math.max(5, (task.durationDays / totalDays) * 100)}%`
                  }}
                  className="absolute top-1 bottom-1 rounded bg-emerald-600/90 border border-emerald-400 shadow-sm flex items-center justify-between px-1.5"
                >
                  <span className="text-[9px] font-bold text-white truncate">{task.progressPct}%</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
