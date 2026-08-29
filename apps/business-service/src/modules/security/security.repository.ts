import { db } from '@enterprise/database';
import { SecurityFilterCriteria, SecurityPagedResponse } from './security.types';
import { logger } from '@enterprise/logger-telemetry';

export class SecurityRepository {
  async querySecurityIncidentRecords(filter: SecurityFilterCriteria = {}): Promise<SecurityPagedResponse<any>> {
    const take = Math.min(filter.limit || 50, 200);
    const skip = filter.offset || 0;
    const where: any = {};
    if (filter.status) where.status = filter.status;
    if (filter.query) {
      where.OR = [
        { name: { contains: filter.query, mode: 'insensitive' } },
        { code: { contains: filter.query, mode: 'insensitive' } }
      ];
    }
    const start = performance.now();
    const items = await (db as any).securityincident?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).securityincident?.count?.({ where }) || items.length;
    const duration = performance.now() - start;
    return {
      items,
      totalCount,
      currentPage: Math.floor(skip / take) + 1,
      pageSize: take,
      hasMore: skip + items.length < totalCount,
      executionDurationMs: Number(duration.toFixed(2))
    };
  }

  async getSecurityIncidentById(id: string): Promise<any | null> {
    return (db as any).securityincident?.findUnique?.({ where: { id } }) || null;
  }

  async insertSecurityIncident(data: any): Promise<any> {
    return (db as any).securityincident?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateSecurityIncident(id: string, data: any): Promise<any> {
    return (db as any).securityincident?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeSecurityIncident(id: string): Promise<boolean> {
    await (db as any).securityincident?.delete?.({ where: { id } });
    return true;
  }

  async queryThreatAlertRecords(filter: SecurityFilterCriteria = {}): Promise<SecurityPagedResponse<any>> {
    const take = Math.min(filter.limit || 50, 200);
    const skip = filter.offset || 0;
    const where: any = {};
    if (filter.status) where.status = filter.status;
    if (filter.query) {
      where.OR = [
        { name: { contains: filter.query, mode: 'insensitive' } },
        { code: { contains: filter.query, mode: 'insensitive' } }
      ];
    }
    const start = performance.now();
    const items = await (db as any).threatalert?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).threatalert?.count?.({ where }) || items.length;
    const duration = performance.now() - start;
    return {
      items,
      totalCount,
      currentPage: Math.floor(skip / take) + 1,
      pageSize: take,
      hasMore: skip + items.length < totalCount,
      executionDurationMs: Number(duration.toFixed(2))
    };
  }

  async getThreatAlertById(id: string): Promise<any | null> {
    return (db as any).threatalert?.findUnique?.({ where: { id } }) || null;
  }

  async insertThreatAlert(data: any): Promise<any> {
    return (db as any).threatalert?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateThreatAlert(id: string, data: any): Promise<any> {
    return (db as any).threatalert?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeThreatAlert(id: string): Promise<boolean> {
    await (db as any).threatalert?.delete?.({ where: { id } });
    return true;
  }

  async queryVulnerabilityScanRecords(filter: SecurityFilterCriteria = {}): Promise<SecurityPagedResponse<any>> {
    const take = Math.min(filter.limit || 50, 200);
    const skip = filter.offset || 0;
    const where: any = {};
    if (filter.status) where.status = filter.status;
    if (filter.query) {
      where.OR = [
        { name: { contains: filter.query, mode: 'insensitive' } },
        { code: { contains: filter.query, mode: 'insensitive' } }
      ];
    }
    const start = performance.now();
    const items = await (db as any).vulnerabilityscan?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).vulnerabilityscan?.count?.({ where }) || items.length;
    const duration = performance.now() - start;
    return {
      items,
      totalCount,
      currentPage: Math.floor(skip / take) + 1,
      pageSize: take,
      hasMore: skip + items.length < totalCount,
      executionDurationMs: Number(duration.toFixed(2))
    };
  }

  async getVulnerabilityScanById(id: string): Promise<any | null> {
    return (db as any).vulnerabilityscan?.findUnique?.({ where: { id } }) || null;
  }

  async insertVulnerabilityScan(data: any): Promise<any> {
    return (db as any).vulnerabilityscan?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateVulnerabilityScan(id: string, data: any): Promise<any> {
    return (db as any).vulnerabilityscan?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeVulnerabilityScan(id: string): Promise<boolean> {
    await (db as any).vulnerabilityscan?.delete?.({ where: { id } });
    return true;
  }

  async queryFirewallRuleRecords(filter: SecurityFilterCriteria = {}): Promise<SecurityPagedResponse<any>> {
    const take = Math.min(filter.limit || 50, 200);
    const skip = filter.offset || 0;
    const where: any = {};
    if (filter.status) where.status = filter.status;
    if (filter.query) {
      where.OR = [
        { name: { contains: filter.query, mode: 'insensitive' } },
        { code: { contains: filter.query, mode: 'insensitive' } }
      ];
    }
    const start = performance.now();
    const items = await (db as any).firewallrule?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).firewallrule?.count?.({ where }) || items.length;
    const duration = performance.now() - start;
    return {
      items,
      totalCount,
      currentPage: Math.floor(skip / take) + 1,
      pageSize: take,
      hasMore: skip + items.length < totalCount,
      executionDurationMs: Number(duration.toFixed(2))
    };
  }

  async getFirewallRuleById(id: string): Promise<any | null> {
    return (db as any).firewallrule?.findUnique?.({ where: { id } }) || null;
  }

  async insertFirewallRule(data: any): Promise<any> {
    return (db as any).firewallrule?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateFirewallRule(id: string, data: any): Promise<any> {
    return (db as any).firewallrule?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeFirewallRule(id: string): Promise<boolean> {
    await (db as any).firewallrule?.delete?.({ where: { id } });
    return true;
  }

  async queryIpAccessListRecords(filter: SecurityFilterCriteria = {}): Promise<SecurityPagedResponse<any>> {
    const take = Math.min(filter.limit || 50, 200);
    const skip = filter.offset || 0;
    const where: any = {};
    if (filter.status) where.status = filter.status;
    if (filter.query) {
      where.OR = [
        { name: { contains: filter.query, mode: 'insensitive' } },
        { code: { contains: filter.query, mode: 'insensitive' } }
      ];
    }
    const start = performance.now();
    const items = await (db as any).ipaccesslist?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).ipaccesslist?.count?.({ where }) || items.length;
    const duration = performance.now() - start;
    return {
      items,
      totalCount,
      currentPage: Math.floor(skip / take) + 1,
      pageSize: take,
      hasMore: skip + items.length < totalCount,
      executionDurationMs: Number(duration.toFixed(2))
    };
  }

  async getIpAccessListById(id: string): Promise<any | null> {
    return (db as any).ipaccesslist?.findUnique?.({ where: { id } }) || null;
  }

  async insertIpAccessList(data: any): Promise<any> {
    return (db as any).ipaccesslist?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateIpAccessList(id: string, data: any): Promise<any> {
    return (db as any).ipaccesslist?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeIpAccessList(id: string): Promise<boolean> {
    await (db as any).ipaccesslist?.delete?.({ where: { id } });
    return true;
  }

  async queryApiKeyRotationRecords(filter: SecurityFilterCriteria = {}): Promise<SecurityPagedResponse<any>> {
    const take = Math.min(filter.limit || 50, 200);
    const skip = filter.offset || 0;
    const where: any = {};
    if (filter.status) where.status = filter.status;
    if (filter.query) {
      where.OR = [
        { name: { contains: filter.query, mode: 'insensitive' } },
        { code: { contains: filter.query, mode: 'insensitive' } }
      ];
    }
    const start = performance.now();
    const items = await (db as any).apikeyrotation?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).apikeyrotation?.count?.({ where }) || items.length;
    const duration = performance.now() - start;
    return {
      items,
      totalCount,
      currentPage: Math.floor(skip / take) + 1,
      pageSize: take,
      hasMore: skip + items.length < totalCount,
      executionDurationMs: Number(duration.toFixed(2))
    };
  }

  async getApiKeyRotationById(id: string): Promise<any | null> {
    return (db as any).apikeyrotation?.findUnique?.({ where: { id } }) || null;
  }

  async insertApiKeyRotation(data: any): Promise<any> {
    return (db as any).apikeyrotation?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateApiKeyRotation(id: string, data: any): Promise<any> {
    return (db as any).apikeyrotation?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeApiKeyRotation(id: string): Promise<boolean> {
    await (db as any).apikeyrotation?.delete?.({ where: { id } });
    return true;
  }

  async queryMfaEnforcementRecords(filter: SecurityFilterCriteria = {}): Promise<SecurityPagedResponse<any>> {
    const take = Math.min(filter.limit || 50, 200);
    const skip = filter.offset || 0;
    const where: any = {};
    if (filter.status) where.status = filter.status;
    if (filter.query) {
      where.OR = [
        { name: { contains: filter.query, mode: 'insensitive' } },
        { code: { contains: filter.query, mode: 'insensitive' } }
      ];
    }
    const start = performance.now();
    const items = await (db as any).mfaenforcement?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).mfaenforcement?.count?.({ where }) || items.length;
    const duration = performance.now() - start;
    return {
      items,
      totalCount,
      currentPage: Math.floor(skip / take) + 1,
      pageSize: take,
      hasMore: skip + items.length < totalCount,
      executionDurationMs: Number(duration.toFixed(2))
    };
  }

  async getMfaEnforcementById(id: string): Promise<any | null> {
    return (db as any).mfaenforcement?.findUnique?.({ where: { id } }) || null;
  }

  async insertMfaEnforcement(data: any): Promise<any> {
    return (db as any).mfaenforcement?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateMfaEnforcement(id: string, data: any): Promise<any> {
    return (db as any).mfaenforcement?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeMfaEnforcement(id: string): Promise<boolean> {
    await (db as any).mfaenforcement?.delete?.({ where: { id } });
    return true;
  }

  async queryCertificateStoreRecords(filter: SecurityFilterCriteria = {}): Promise<SecurityPagedResponse<any>> {
    const take = Math.min(filter.limit || 50, 200);
    const skip = filter.offset || 0;
    const where: any = {};
    if (filter.status) where.status = filter.status;
    if (filter.query) {
      where.OR = [
        { name: { contains: filter.query, mode: 'insensitive' } },
        { code: { contains: filter.query, mode: 'insensitive' } }
      ];
    }
    const start = performance.now();
    const items = await (db as any).certificatestore?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).certificatestore?.count?.({ where }) || items.length;
    const duration = performance.now() - start;
    return {
      items,
      totalCount,
      currentPage: Math.floor(skip / take) + 1,
      pageSize: take,
      hasMore: skip + items.length < totalCount,
      executionDurationMs: Number(duration.toFixed(2))
    };
  }

  async getCertificateStoreById(id: string): Promise<any | null> {
    return (db as any).certificatestore?.findUnique?.({ where: { id } }) || null;
  }

  async insertCertificateStore(data: any): Promise<any> {
    return (db as any).certificatestore?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateCertificateStore(id: string, data: any): Promise<any> {
    return (db as any).certificatestore?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeCertificateStore(id: string): Promise<boolean> {
    await (db as any).certificatestore?.delete?.({ where: { id } });
    return true;
  }

  async querySessionTraceRecords(filter: SecurityFilterCriteria = {}): Promise<SecurityPagedResponse<any>> {
    const take = Math.min(filter.limit || 50, 200);
    const skip = filter.offset || 0;
    const where: any = {};
    if (filter.status) where.status = filter.status;
    if (filter.query) {
      where.OR = [
        { name: { contains: filter.query, mode: 'insensitive' } },
        { code: { contains: filter.query, mode: 'insensitive' } }
      ];
    }
    const start = performance.now();
    const items = await (db as any).sessiontrace?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).sessiontrace?.count?.({ where }) || items.length;
    const duration = performance.now() - start;
    return {
      items,
      totalCount,
      currentPage: Math.floor(skip / take) + 1,
      pageSize: take,
      hasMore: skip + items.length < totalCount,
      executionDurationMs: Number(duration.toFixed(2))
    };
  }

  async getSessionTraceById(id: string): Promise<any | null> {
    return (db as any).sessiontrace?.findUnique?.({ where: { id } }) || null;
  }

  async insertSessionTrace(data: any): Promise<any> {
    return (db as any).sessiontrace?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateSessionTrace(id: string, data: any): Promise<any> {
    return (db as any).sessiontrace?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeSessionTrace(id: string): Promise<boolean> {
    await (db as any).sessiontrace?.delete?.({ where: { id } });
    return true;
  }

  async queryAnomalyEventRecords(filter: SecurityFilterCriteria = {}): Promise<SecurityPagedResponse<any>> {
    const take = Math.min(filter.limit || 50, 200);
    const skip = filter.offset || 0;
    const where: any = {};
    if (filter.status) where.status = filter.status;
    if (filter.query) {
      where.OR = [
        { name: { contains: filter.query, mode: 'insensitive' } },
        { code: { contains: filter.query, mode: 'insensitive' } }
      ];
    }
    const start = performance.now();
    const items = await (db as any).anomalyevent?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).anomalyevent?.count?.({ where }) || items.length;
    const duration = performance.now() - start;
    return {
      items,
      totalCount,
      currentPage: Math.floor(skip / take) + 1,
      pageSize: take,
      hasMore: skip + items.length < totalCount,
      executionDurationMs: Number(duration.toFixed(2))
    };
  }

  async getAnomalyEventById(id: string): Promise<any | null> {
    return (db as any).anomalyevent?.findUnique?.({ where: { id } }) || null;
  }

  async insertAnomalyEvent(data: any): Promise<any> {
    return (db as any).anomalyevent?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateAnomalyEvent(id: string, data: any): Promise<any> {
    return (db as any).anomalyevent?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeAnomalyEvent(id: string): Promise<boolean> {
    await (db as any).anomalyevent?.delete?.({ where: { id } });
    return true;
  }

}
