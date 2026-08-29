import React from 'react';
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
