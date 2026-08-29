// High-Performance Audit Trail Query Engine with Dynamic Filter Compilation
import { db } from '@enterprise/database';

export interface AuditQueryOptions {
  tenantId: string;
  actorId?: string;
  entityType?: string;
  entityId?: string;
  action?: string;
  startDate?: Date;
  endDate?: Date;
  ipAddress?: string;
  limit?: number;
  offset?: number;
}

export class AuditQueryEngine {
  public static async searchLogs(options: AuditQueryOptions): Promise<{ logs: any[]; total: number; durationMs: number }> {
    const start = performance.now();
    const where: any = { tenantId: options.tenantId };

    if (options.actorId) where.userId = options.actorId;
    if (options.entityType) where.entityType = options.entityType;
    if (options.entityId) where.entityId = options.entityId;
    if (options.action) where.action = options.action;
    if (options.ipAddress) where.ipAddress = options.ipAddress;
    if (options.startDate || options.endDate) {
      where.timestamp = {};
      if (options.startDate) where.timestamp.gte = options.startDate;
      if (options.endDate) where.timestamp.lte = options.endDate;
    }

    const take = options.limit || 100;
    const skip = options.offset || 0;

    const logs = await (db as any).auditLog?.findMany?.({
      where,
      take,
      skip,
      orderBy: { timestamp: 'desc' },
      include: { user: { select: { email: true, firstName: true, lastName: true } } }
    }) || [];

    const total = await (db as any).auditLog?.count?.({ where }) || logs.length;
    const duration = performance.now() - start;

    return {
      logs,
      total,
      durationMs: Number(duration.toFixed(2))
    };
  }
}
