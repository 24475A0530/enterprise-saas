const { writeFile } = require('../utils');

const dbPkgJson = {
  name: "@enterprise/database",
  version: "1.0.0",
  private: true,
  main: "./dist/index.js",
  types: "./dist/index.d.ts",
  scripts: {
    "build": "tsc",
    "generate": "prisma generate",
    "migrate": "prisma migrate deploy",
    "seed": "node dist/seed/seed-enterprise.js",
    "studio": "prisma studio"
  },
  dependencies: {
    "@prisma/client": "^5.21.1",
    "dotenv": "^16.4.5"
  },
  devDependencies: {
    "@enterprise/config": "*",
    "prisma": "^5.21.1",
    "typescript": "^5.6.3"
  }
};

const dbTsConfig = {
  extends: "@enterprise/config/tsconfig.node.json",
  compilerOptions: {
    rootDir: "./src",
    outDir: "./dist"
  },
  include: ["src/**/*"]
};

const tenantContext = `import { AsyncLocalStorage } from 'async_hooks';

export interface TenantContextPayload {
  tenantId: string;
  userId?: string;
  userEmail?: string;
  roleSlug?: string;
  permissions?: string[];
  isSuperAdmin?: boolean;
}

export const tenantStorage = new AsyncLocalStorage<TenantContextPayload>();

export function getTenantContext(): TenantContextPayload | undefined {
  return tenantStorage.getStore();
}

export function requireTenantContext(): TenantContextPayload {
  const ctx = getTenantContext();
  if (!ctx || !ctx.tenantId) {
    throw new Error('[Security Exception] Missing active Tenant Context in thread execution scope.');
  }
  return ctx;
}

export function runWithTenantContext<R>(context: TenantContextPayload, fn: () => R): R {
  return tenantStorage.run(context, fn);
}
`;

const clientTs = `import { PrismaClient } from '@prisma/client';
import { getTenantContext } from './tenant-context';

declare global {
  var prismaGlobal: PrismaClient | undefined;
}

export const rawPrisma = global.prismaGlobal || new PrismaClient({
  log: process.env.NODE_ENV === 'development' ? ['error', 'warn'] : ['error']
});

if (process.env.NODE_ENV !== 'production') {
  global.prismaGlobal = rawPrisma;
}

export const db = rawPrisma.$extends({
  name: 'enterpriseMultiTenantGuard',
  query: {
    $allModels: {
      async $allOperations({ model, operation, args, query }) {
        const ctx = getTenantContext();
        const tenantScopedModels = [
          'User', 'Role', 'ApiKey', 'AuditLog', 'Subscription', 'UsageRecord',
          'Invoice', 'Company', 'Contact', 'Lead', 'DealPipeline', 'Deal',
          'Project', 'Department', 'Employee', 'Workflow', 'WebhookEndpoint',
          'Dashboard', 'IntegrationConnection'
        ];

        if (ctx && ctx.tenantId && tenantScopedModels.includes(model as string)) {
          const tenantId = ctx.tenantId;

          if (['findFirst', 'findMany', 'findUnique', 'count', 'aggregate', 'groupBy'].includes(operation)) {
            args.where = { ...args.where, tenantId };
          } else if (['create', 'createMany'].includes(operation)) {
            if (operation === 'create' && args.data) {
              args.data = { ...args.data, tenantId };
            } else if (operation === 'createMany' && Array.isArray(args.data)) {
              args.data = args.data.map((item: any) => ({ ...item, tenantId }));
            }
          } else if (['update', 'updateMany', 'upsert', 'delete', 'deleteMany'].includes(operation)) {
            args.where = { ...args.where, tenantId };
          }
        }

        return query(args);
      }
    }
  }
});

export type EnterpriseDb = typeof db;
`;

const auditLogger = `import { db } from './client';
import { getTenantContext } from './tenant-context';

export interface RecordAuditParams {
  action: 'CREATE' | 'READ' | 'UPDATE' | 'DELETE' | 'LOGIN' | 'LOGOUT' | 'PASSWORD_RESET' | 'ROLE_CHANGE' | 'API_KEY_CREATE' | 'API_KEY_REVOKE' | 'EXPORT_DATA' | 'SECURITY_VIOLATION';
  entityType: string;
  entityId?: string;
  details: Record<string, any>;
  ipAddress?: string;
  userAgent?: string;
}

export async function logAuditEvent(params: RecordAuditParams) {
  try {
    const ctx = getTenantContext();
    const tenantId = ctx?.tenantId;
    const userId = ctx?.userId;

    if (!tenantId) return;

    await db.auditLog.create({
      data: {
        tenantId,
        userId: userId || null,
        action: params.action as any,
        entityType: params.entityType,
        entityId: params.entityId || null,
        details: params.details,
        ipAddress: params.ipAddress || null,
        userAgent: params.userAgent || null
      }
    });
  } catch (error) {
    console.error('[AuditLogger] Failed to write audit event:', error);
  }
}
`;

const indexTs = `export * from '@prisma/client';
export * from './client';
export * from './tenant-context';
export * from './audit-logger';
`;

const seedTs = `import { rawPrisma } from '../client';

export async function seedEnterpriseDatabase() {
  console.log('Seeding Enterprise SaaS Data Architecture...');
  
  // Seed Plans
  const starter = await rawPrisma.plan.upsert({
    where: { slug: 'starter' },
    update: {},
    create: {
      name: 'Starter Tier',
      slug: 'starter',
      description: 'Agile teams and fast-growing startups',
      monthlyPrice: 49.00,
      annualPrice: 490.00,
      currency: 'USD'
    }
  });

  const enterprise = await rawPrisma.plan.upsert({
    where: { slug: 'enterprise' },
    update: {},
    create: {
      name: 'Enterprise Ultra',
      slug: 'enterprise',
      description: 'Dedicated infrastructure, SAML SSO, Custom SLAs',
      monthlyPrice: 999.00,
      annualPrice: 9990.00,
      currency: 'USD'
    }
  });

  console.log('Database Seed complete.');
}

if (require.main === module) {
  seedEnterpriseDatabase()
    .catch(console.error)
    .finally(() => rawPrisma.$disconnect());
}
`;

writeFile('packages/database/package.json', JSON.stringify(dbPkgJson, null, 2));
writeFile('packages/database/tsconfig.json', JSON.stringify(dbTsConfig, null, 2));
writeFile('packages/database/src/tenant-context.ts', tenantContext);
writeFile('packages/database/src/client.ts', clientTs);
writeFile('packages/database/src/audit-logger.ts', auditLogger);
writeFile('packages/database/src/index.ts', indexTs);
writeFile('packages/database/src/seed/seed-enterprise.ts', seedTs);

console.log('[Database Src] Package files created successfully.');
