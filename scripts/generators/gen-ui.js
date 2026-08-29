const { writeFile } = require('../utils');

const uiPkg = {
  name: "@enterprise/ui",
  version: "1.0.0",
  private: true,
  main: "./dist/index.js",
  types: "./dist/index.d.ts",
  scripts: { "build": "tsc" },
  dependencies: {
    "clsx": "^2.1.1",
    "tailwind-merge": "^2.5.4",
    "lucide-react": "^0.454.0"
  },
  peerDependencies: {
    "react": "^18.3.1 || ^19.0.0",
    "react-dom": "^18.3.1 || ^19.0.0"
  },
  devDependencies: {
    "@enterprise/config": "*",
    "@types/react": "^18.3.12",
    "@types/react-dom": "^18.3.1",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "typescript": "^5.6.3"
  }
};

const uiTsConfig = {
  extends: "@enterprise/config/tsconfig.base.json",
  compilerOptions: {
    rootDir: "./src",
    outDir: "./dist",
    jsx: "react-jsx",
    declaration: true,
    declarationMap: true
  },
  include: ["src/**/*"]
};

const utilsTs = `import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
`;

const buttonTsx = `import React from 'react';
import { cn } from '../utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, children, disabled, ...props }, ref) => {
    const baseStyles = "inline-flex items-center justify-center font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none rounded-md";
    
    const variants = {
      primary: "bg-emerald-600 text-white hover:bg-emerald-700 focus-visible:ring-emerald-500 shadow-sm",
      secondary: "bg-slate-800 text-slate-100 hover:bg-slate-700 focus-visible:ring-slate-500",
      outline: "border border-slate-700 text-slate-200 hover:bg-slate-800 focus-visible:ring-slate-500",
      ghost: "text-slate-300 hover:bg-slate-800 hover:text-white",
      danger: "bg-rose-600 text-white hover:bg-rose-700 focus-visible:ring-rose-500 shadow-sm"
    };

    const sizes = {
      sm: "h-8 px-3 text-xs",
      md: "h-10 px-4 py-2 text-sm",
      lg: "h-12 px-6 text-base"
    };

    return (
      <button
        ref={ref}
        disabled={disabled || isLoading}
        className={cn(baseStyles, variants[variant], sizes[size], className)}
        {...props}
      >
        {isLoading ? (
          <span className="mr-2 inline-block h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent" />
        ) : null}
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";
`;

const statCardTsx = `import React from 'react';
import { cn } from '../utils';

export interface StatCardProps {
  title: string;
  value: string | number;
  change?: string;
  isPositive?: boolean;
  icon?: React.ReactNode;
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({ title, value, change, isPositive, icon, className }) => {
  return (
    <div className={cn("p-6 bg-slate-900 border border-slate-800 rounded-xl shadow-sm text-slate-100", className)}>
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-slate-400">{title}</span>
        {icon && <div className="p-2 bg-slate-800 rounded-lg text-emerald-400">{icon}</div>}
      </div>
      <div className="mt-4 flex items-baseline justify-between">
        <h3 className="text-2xl font-bold tracking-tight text-white">{value}</h3>
        {change && (
          <span className={cn("text-xs font-semibold px-2 py-0.5 rounded", isPositive ? "bg-emerald-950 text-emerald-400 border border-emerald-800" : "bg-rose-950 text-rose-400 border border-rose-800")}>
            {change}
          </span>
        )}
      </div>
    </div>
  );
};
`;

const dataTableTsx = `import React from 'react';
import { cn } from '../utils';

export interface Column<T> {
  header: string;
  accessorKey?: keyof T;
  cell?: (row: T) => React.ReactNode;
}

export interface DataTableProps<T> {
  columns: Column<T>[];
  data: T[];
  emptyMessage?: string;
}

export function DataTable<T extends { id?: string | number }>({ columns, data, emptyMessage = "No records found" }: DataTableProps<T>) {
  return (
    <div className="w-full overflow-x-auto rounded-lg border border-slate-800 bg-slate-900">
      <table className="w-full text-left text-sm text-slate-300">
        <thead className="bg-slate-950 text-xs uppercase text-slate-400 border-b border-slate-800">
          <tr>
            {columns.map((col, idx) => (
              <th key={idx} className="px-6 py-4 font-semibold">{col.header}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-800">
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length} className="px-6 py-8 text-center text-slate-500">
                {emptyMessage}
              </td>
            </tr>
          ) : (
            data.map((row, rowIdx) => (
              <tr key={row.id || rowIdx} className="hover:bg-slate-800/50 transition-colors">
                {columns.map((col, colIdx) => (
                  <td key={colIdx} className="px-6 py-4">
                    {col.cell ? col.cell(row) : (col.accessorKey ? String(row[col.accessorKey] ?? '') : '')}
                  </td>
                ))}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
`;

const badgeTsx = `import React from 'react';
import { cn } from '../utils';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'success' | 'warning' | 'danger' | 'info';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({ children, variant = 'default', className }) => {
  const variants = {
    default: "bg-slate-800 text-slate-300 border-slate-700",
    success: "bg-emerald-950 text-emerald-400 border-emerald-800",
    warning: "bg-amber-950 text-amber-400 border-amber-800",
    danger: "bg-rose-950 text-rose-400 border-rose-800",
    info: "bg-blue-950 text-blue-400 border-blue-800"
  };

  return (
    <span className={cn("inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border", variants[variant], className)}>
      {children}
    </span>
  );
};
`;

const uiIndexTs = `export * from './utils';
export * from './components/Button';
export * from './components/StatCard';
export * from './components/DataTable';
export * from './components/Badge';
`;

writeFile('packages/ui/package.json', JSON.stringify(uiPkg, null, 2));
writeFile('packages/ui/tsconfig.json', JSON.stringify(uiTsConfig, null, 2));
writeFile('packages/ui/src/utils.ts', utilsTs);
writeFile('packages/ui/src/components/Button.tsx', buttonTsx);
writeFile('packages/ui/src/components/StatCard.tsx', statCardTsx);
writeFile('packages/ui/src/components/DataTable.tsx', dataTableTsx);
writeFile('packages/ui/src/components/Badge.tsx', badgeTsx);
writeFile('packages/ui/src/index.ts', uiIndexTs);

console.log('[UI] Component Package created.');
