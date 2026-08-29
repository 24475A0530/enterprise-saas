const { writeFile } = require('../utils');

const webPkg = {
  name: "@enterprise/web",
  version: "1.0.0",
  private: true,
  scripts: {
    "dev": "next dev -p 3000",
    "build": "next build",
    "start": "next start -p 3000",
    "lint": "next lint"
  },
  dependencies: {
    "next": "^14.2.16",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "lucide-react": "^0.454.0",
    "clsx": "^2.1.1",
    "tailwind-merge": "^2.5.4",
    "@enterprise/ui": "*",
    "@enterprise/sdk": "*"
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

const webTsConfig = {
  extends: "@enterprise/config/tsconfig.nextjs.json",
  include: ["next-env.d.ts", "**/*.ts", "**/*.tsx", ".next/types/**/*.ts"],
  exclude: ["node_modules"]
};

const nextConfig = `/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ["@enterprise/ui", "@enterprise/sdk"],
};

module.exports = nextConfig;
`;

const tailwindConfig = `/** @type {import('tailwindcss').Config} */
module.exports = {
  presets: [require("@enterprise/config/tailwind.preset.js")],
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "../../packages/ui/src/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  plugins: [],
};
`;

const postcssConfig = `module.exports = {
  plugins: {
    tailwindcss: {},
    autoprefixer: {},
  },
};
`;

const globalsCss = `@tailwind base;
@tailwind components;
@tailwind utilities;

:root {
  --background: 222.2 84% 4.9%;
  --foreground: 210 40% 98%;
  --card: 222.2 84% 4.9%;
  --card-foreground: 210 40% 98%;
  --popover: 222.2 84% 4.9%;
  --popover-foreground: 210 40% 98%;
  --primary: 142.1 76.2% 36.3%;
  --primary-foreground: 355.7 100% 97.3%;
  --secondary: 217.2 32.6% 17.5%;
  --secondary-foreground: 210 40% 98%;
  --muted: 217.2 32.6% 17.5%;
  --muted-foreground: 215 20.2% 65.1%;
  --accent: 217.2 32.6% 17.5%;
  --accent-foreground: 210 40% 98%;
  --destructive: 0 62.8% 30.6%;
  --destructive-foreground: 210 40% 98%;
  --border: 217.2 32.6% 17.5%;
  --input: 217.2 32.6% 17.5%;
  --ring: 142.1 76.2% 36.3%;
  --radius: 0.5rem;
}

body {
  background-color: #020617;
  color: #f8fafc;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif;
}
`;

const rootLayoutTsx = `import React from 'react';
import './globals.css';

export const metadata = {
  title: 'OmniScale Enterprise SaaS Suite',
  description: 'Production-Grade Multi-Tenant SaaS Workspace Platform',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-slate-950 text-slate-100 antialiased">
        {children}
      </body>
    </html>
  );
}
`;

const homePageTsx = `import React from 'react';
import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-950 p-6 text-center">
      <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-400">
        <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
        OmniScale Enterprise SaaS Architecture v1.0
      </div>
      <h1 className="mt-6 text-5xl font-extrabold tracking-tight text-white sm:text-6xl">
        The Next-Gen <span className="text-emerald-500">Enterprise Cloud</span> OS
      </h1>
      <p className="mt-4 max-w-2xl text-lg text-slate-400">
        Multi-tenant isolation, enterprise RBAC/ABAC, automated billing, CRM pipeline, agile sprint ops, HRMS, and visual workflow automation engines in one monorepo.
      </p>
      <div className="mt-8 flex gap-4">
        <Link href="/dashboard" className="rounded-lg bg-emerald-600 px-6 py-3 text-sm font-semibold text-white hover:bg-emerald-500 transition-colors shadow-lg shadow-emerald-900/40">
          Open Workspace Dashboard &rarr;
        </Link>
        <Link href="/login" className="rounded-lg border border-slate-800 bg-slate-900 px-6 py-3 text-sm font-semibold text-slate-200 hover:bg-slate-800 transition-colors">
          Tenant Sign In
        </Link>
      </div>
    </div>
  );
}
`;

const dashboardLayoutTsx = `import React from 'react';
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
`;

const dashboardPageTsx = `import React from 'react';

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
`;

writeFile('apps/web/package.json', JSON.stringify(webPkg, null, 2));
writeFile('apps/web/tsconfig.json', JSON.stringify(webTsConfig, null, 2));
writeFile('apps/web/next.config.js', nextConfig);
writeFile('apps/web/tailwind.config.js', tailwindConfig);
writeFile('apps/web/postcss.config.js', postcssConfig);
writeFile('apps/web/app/globals.css', globalsCss);
writeFile('apps/web/app/layout.tsx', rootLayoutTsx);
writeFile('apps/web/app/page.tsx', homePageTsx);
writeFile('apps/web/app/dashboard/layout.tsx', dashboardLayoutTsx);
writeFile('apps/web/app/dashboard/page.tsx', dashboardPageTsx);

console.log('[Web App] Next.js Enterprise Portal generated.');
