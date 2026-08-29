import { PrismaClient } from '@prisma/client';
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
