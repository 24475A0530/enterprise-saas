import React from 'react';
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
