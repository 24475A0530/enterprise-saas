import React from 'react';

export default function DashboardOverviewPage() {
  const stats = [
    { title: "Monthly Recurring Revenue (MRR)", value: "$124,500.00", change: "+18.4%", isPositive: true },
    { title: "Active Tenant Users", value: "1,420", change: "+12.1%", isPositive: true },
    { title: "CRM Deal Pipeline Value", value: "$3,890,000.00", change: "+24.8%", isPositive: true },
    { title: "Active Agile Sprints", value: "14 Sprints", change: "98.2% on-time", isPositive: true }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-white">Executive Command Center</h2>
        <p className="text-sm text-slate-400">Live operational telemetry and cross-module insights across your enterprise organization.</p>
      </div>

      {/* Metric Cards Grid */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((stat, idx) => (
          <div key={idx} className="rounded-xl border border-slate-800 bg-slate-900 p-6 shadow-sm">
            <div className="text-sm font-medium text-slate-400">{stat.title}</div>
            <div className="mt-3 flex items-baseline justify-between">
              <div className="text-2xl font-bold text-white">{stat.value}</div>
              <span className="rounded bg-emerald-950 px-2 py-0.5 text-xs font-semibold text-emerald-400 border border-emerald-800">
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Domain Operational Modules Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
          <h3 className="text-lg font-bold text-white mb-4">Live Multi-Tenant Activity Stream</h3>
          <div className="space-y-3 font-mono text-xs">
            <div className="flex items-center justify-between p-3 rounded bg-slate-950 border border-slate-800">
              <span className="text-emerald-400">[CRM] Deal 'MegaCorp Cloud Migration' moved to Negotiation ($450,000)</span>
              <span className="text-slate-500">2m ago</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded bg-slate-950 border border-slate-800">
              <span className="text-blue-400">[WORKFLOW] Trigger 'Webhook Dispatch' finished successfully (34ms)</span>
              <span className="text-slate-500">5m ago</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded bg-slate-950 border border-slate-800">
              <span className="text-amber-400">[HRMS] Leave Request approved for Dev Lead (Engineering Dept)</span>
              <span className="text-slate-500">12m ago</span>
            </div>
          </div>
        </div>

        <div className="rounded-xl border border-slate-800 bg-slate-900 p-6">
          <h3 className="text-lg font-bold text-white mb-4">Enterprise Compliance & Security Status</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center text-sm border-b border-slate-800 pb-3">
              <span className="text-slate-300">Tenant Data Isolation Layer</span>
              <span className="text-emerald-400 font-semibold">Row-Level Context Enforced</span>
            </div>
            <div className="flex justify-between items-center text-sm border-b border-slate-800 pb-3">
              <span className="text-slate-300">Audit Trail Immutability</span>
              <span className="text-emerald-400 font-semibold">Enabled (365-Day Retention)</span>
            </div>
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-300">SSO & MFA Enforcement</span>
              <span className="text-emerald-400 font-semibold">Active (SAML 2.0 / TOTP)</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
