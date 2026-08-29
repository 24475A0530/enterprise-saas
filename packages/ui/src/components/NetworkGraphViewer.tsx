// Interactive SVG Network Topology & Relationship Visualizer
import React from 'react';

export interface NetworkNodeItem {
  id: string;
  label: string;
  x: number;
  y: number;
  category: 'user' | 'tenant' | 'service' | 'database';
}

export interface NetworkLinkItem {
  sourceId: string;
  targetId: string;
  label?: string;
}

export const NetworkGraphViewer: React.FC<{ nodes: NetworkNodeItem[]; links: NetworkLinkItem[] }> = ({ nodes, links }) => {
  const nodeMap = new Map<string, NetworkNodeItem>(nodes.map(n => [n.id, n]));

  const categoryColors = {
    user: '#3b82f6',
    tenant: '#10b981',
    service: '#f59e0b',
    database: '#ec4899'
  };

  return (
    <div className="w-full rounded-xl border border-slate-800 bg-slate-950 p-6 text-slate-200">
      <h4 className="text-base font-bold text-white mb-4">Enterprise Domain Entity Relationship Topology</h4>
      <div className="relative w-full h-[400px] border border-slate-800/80 rounded-lg overflow-hidden bg-slate-900/40">
        <svg className="w-full h-full">
          {/* Render Links */}
          {links.map((link, idx) => {
            const s = nodeMap.get(link.sourceId);
            const t = nodeMap.get(link.targetId);
            if (!s || !t) return null;
            return (
              <line
                key={idx}
                x1={s.x}
                y1={s.y}
                x2={t.x}
                y2={t.y}
                stroke="#475569"
                strokeWidth="1.5"
                strokeDasharray="4 2"
              />
            );
          })}

          {/* Render Nodes */}
          {nodes.map(node => (
            <g key={node.id} transform={`translate(${node.x}, ${node.y})`}>
              <circle r="18" fill={categoryColors[node.category]} className="opacity-90 shadow-md" />
              <circle r="22" fill="none" stroke={categoryColors[node.category]} strokeWidth="1" opacity="0.4" />
              <text y="32" textAnchor="middle" fill="#e2e8f0" fontSize="10" fontFamily="sans-serif" fontWeight="600">
                {node.label}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
};
