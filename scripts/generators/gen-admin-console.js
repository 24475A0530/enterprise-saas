const { writeFile } = require('../utils');

const adminPkg = {
  name: "@enterprise/admin-console",
  version: "1.0.0",
  private: true,
  scripts: {
    "dev": "next dev -p 3001",
    "build": "next build",
    "start": "next start -p 3001"
  },
  dependencies: {
    "next": "^14.2.16",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "lucide-react": "^0.454.0",
    "@enterprise/ui": "*"
  },
  devDependencies: {
    "@enterprise/config": "*",
    "@types/node": "^22.8.4",
    "@types/react": "^18.3.12",
    "@types/react-dom": "^18.3.1",
    "autoprefixer": "^10.4.20",
    "postcss": "^8.4.47",
    "tailwindcss": "^3.4.14",
    "typescript": "^5.6.3"
  }
};

const adminTsConfig = {
  extends: "@enterprise/config/tsconfig.nextjs.json",
  include: ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"]
};

const adminLayoutTsx = `import React from 'react';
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
`;

const adminPageTsx = `import React from 'react';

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
`;

const adminGlobalsCss = `@tailwind base;
@tailwind components;
@tailwind utilities;

body {
  background-color: #020617;
  color: #f8fafc;
}
`;

const nextConfig = `/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ["@enterprise/ui"]
};
module.exports = nextConfig;
`;

const tailwindConfig = `/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [require("@enterprise/config/tailwind.preset.js")],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "../../packages/ui/src/**/*.{js,ts,jsx,tsx,mdx}",
  ]
};
`;

const postcssConfig = `module.exports = {
  plugins: { tailwindcss: {}, autoprefixer: {} }
};
`;

writeFile('apps/admin-console/package.json', JSON.stringify(adminPkg, null, 2));
writeFile('apps/admin-console/tsconfig.json', JSON.stringify(adminTsConfig, null, 2));
writeFile('apps/admin-console/next.config.js', nextConfig);
writeFile('apps/admin-console/tailwind.config.js', tailwindConfig);
writeFile('apps/admin-console/postcss.config.js', postcssConfig);
writeFile('apps/admin-console/app/globals.css', adminGlobalsCss);
writeFile('apps/admin-console/app/layout.tsx', adminLayoutTsx);
writeFile('apps/admin-console/app/page.tsx', adminPageTsx);

console.log('[Admin Console] App generated.');
