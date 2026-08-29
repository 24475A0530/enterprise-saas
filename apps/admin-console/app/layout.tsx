import React from 'react';
import './globals.css';

export const metadata = {
  title: 'OmniScale SaaS Platform SuperAdmin & Ops Console',
  description: 'Global Tenant Provisioning, Telemetry, and Infrastructure Ops'
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased">
        <div className="flex min-h-screen">
          <aside className="w-64 border-r border-slate-800 bg-slate-900/90 p-4">
            <div className="flex items-center gap-2 px-2 py-4 border-b border-slate-800 text-rose-500 font-bold">
              🛡️ SuperAdmin Ops
            </div>
            <nav className="mt-6 space-y-1 text-sm">
              <div className="px-3 py-2 text-white bg-slate-800 rounded">🏢 Tenant Fleet</div>
              <div className="px-3 py-2 text-slate-400 hover:text-white">💳 Global Billing</div>
              <div className="px-3 py-2 text-slate-400 hover:text-white">📜 Compliance & SIEM</div>
              <div className="px-3 py-2 text-slate-400 hover:text-white">⚡ Worker Health</div>
            </nav>
          </aside>
          <main className="flex-1 p-8">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
