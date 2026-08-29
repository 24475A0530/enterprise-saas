import React from 'react';
import Link from 'next/link';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-slate-950">
      {/* Sidebar Navigation */}
      <aside className="w-64 border-r border-slate-800 bg-slate-900/60 p-4 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 px-2 py-4 border-b border-slate-800">
            <div className="h-8 w-8 rounded-lg bg-emerald-600 flex items-center justify-center font-bold text-white shadow-md">
              OS
            </div>
            <div>
              <div className="text-sm font-bold text-white">OmniScale</div>
              <div className="text-xs text-emerald-400 font-medium">Acme Corp (Enterprise)</div>
            </div>
          </div>

          <nav className="mt-6 space-y-1">
            <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md bg-slate-800 text-white">
              <span>📊</span> Overview & BI
            </Link>
            <Link href="/dashboard/crm" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-slate-400 hover:bg-slate-800/60 hover:text-white">
              <span>💼</span> CRM & Deals
            </Link>
            <Link href="/dashboard/projects" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-slate-400 hover:bg-slate-800/60 hover:text-white">
              <span>🚀</span> Projects & Sprints
            </Link>
            <Link href="/dashboard/hrms" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-slate-400 hover:bg-slate-800/60 hover:text-white">
              <span>👥</span> HRMS & Org Tree
            </Link>
            <Link href="/dashboard/workflows" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-slate-400 hover:bg-slate-800/60 hover:text-white">
              <span>⚡</span> Automations & Webhooks
            </Link>
            <Link href="/dashboard/settings" className="flex items-center gap-3 px-3 py-2 text-sm font-medium rounded-md text-slate-400 hover:bg-slate-800/60 hover:text-white">
              <span>⚙️</span> Tenant Settings & IAM
            </Link>
          </nav>
        </div>

        <div className="p-2 border-t border-slate-800 text-xs text-slate-500">
          Multi-Tenant ID: <span className="font-mono text-slate-400">acme-corp</span>
        </div>
      </aside>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        <header className="h-16 border-b border-slate-800 bg-slate-900/40 px-8 flex items-center justify-between">
          <div className="text-sm text-slate-400 font-medium">Enterprise Workspace &bull; Production Environment</div>
          <div className="flex items-center gap-4">
            <span className="text-xs px-2.5 py-1 rounded-full bg-emerald-950 text-emerald-400 border border-emerald-800">
              SOC-2 Type II Compliant
            </span>
            <div className="h-8 w-8 rounded-full bg-slate-800 flex items-center justify-center text-xs font-semibold text-slate-300">
              JD
            </div>
          </div>
        </header>

        <main className="p-8 flex-1">
          {children}
        </main>
      </div>
    </div>
  );
}
