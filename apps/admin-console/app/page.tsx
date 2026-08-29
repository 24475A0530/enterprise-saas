import React from 'react';

export default function AdminFleetPage() {
  const tenants = [
    { name: "Acme Global Enterprises", slug: "acme-corp", tier: "Enterprise", status: "ACTIVE", users: 480, mrr: "$9,990.00" },
    { name: "Starlight Biotech", slug: "starlight-bio", tier: "Pro", status: "ACTIVE", users: 95, mrr: "$1,290.00" },
    { name: "Apex Logistics Ltd", slug: "apex-logistics", tier: "Enterprise", status: "ACTIVE", users: 840, mrr: "$14,500.00" },
    { name: "Nexus Quantum AI", slug: "nexus-ai", tier: "Trial", status: "ACTIVE", users: 12, mrr: "$0.00" }
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-white">Global Tenant Fleet Orchestrator</h1>
      <div className="rounded-xl border border-slate-800 bg-slate-900 overflow-hidden">
        <table className="w-full text-left text-sm text-slate-300">
          <thead className="bg-slate-950 text-xs uppercase text-slate-400 border-b border-slate-800">
            <tr>
              <th className="p-4">Tenant Name</th>
              <th className="p-4">Slug</th>
              <th className="p-4">Tier</th>
              <th className="p-4">Active Seats</th>
              <th className="p-4">MRR</th>
              <th className="p-4">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800">
            {tenants.map((t, idx) => (
              <tr key={idx} className="hover:bg-slate-800/40">
                <td className="p-4 font-semibold text-white">{t.name}</td>
                <td className="p-4 font-mono text-xs text-slate-400">{t.slug}</td>
                <td className="p-4"><span className="px-2 py-0.5 rounded text-xs bg-slate-800 text-slate-200">{t.tier}</span></td>
                <td className="p-4">{t.users} users</td>
                <td className="p-4 font-semibold text-emerald-400">{t.mrr}</td>
                <td className="p-4"><span className="px-2 py-0.5 rounded text-xs bg-emerald-950 text-emerald-400 border border-emerald-800">{t.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
