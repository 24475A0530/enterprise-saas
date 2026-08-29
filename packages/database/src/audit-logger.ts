import { db } from './client';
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
