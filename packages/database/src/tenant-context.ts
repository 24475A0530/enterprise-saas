import { AsyncLocalStorage } from 'async_hooks';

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
