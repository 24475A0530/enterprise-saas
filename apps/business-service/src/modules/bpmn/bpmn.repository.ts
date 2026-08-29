import { db } from '@enterprise/database';
import { BpmnFilterCriteria, BpmnPagedResponse } from './bpmn.types';
import { logger } from '@enterprise/logger-telemetry';

export class BpmnRepository {
  async queryProcessDefinitionRecords(filter: BpmnFilterCriteria = {}): Promise<BpmnPagedResponse<any>> {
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
    const items = await (db as any).processdefinition?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).processdefinition?.count?.({ where }) || items.length;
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

  async getProcessDefinitionById(id: string): Promise<any | null> {
    return (db as any).processdefinition?.findUnique?.({ where: { id } }) || null;
  }

  async insertProcessDefinition(data: any): Promise<any> {
    return (db as any).processdefinition?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateProcessDefinition(id: string, data: any): Promise<any> {
    return (db as any).processdefinition?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeProcessDefinition(id: string): Promise<boolean> {
    await (db as any).processdefinition?.delete?.({ where: { id } });
    return true;
  }

  async queryProcessInstanceRecords(filter: BpmnFilterCriteria = {}): Promise<BpmnPagedResponse<any>> {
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
    const items = await (db as any).processinstance?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).processinstance?.count?.({ where }) || items.length;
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

  async getProcessInstanceById(id: string): Promise<any | null> {
    return (db as any).processinstance?.findUnique?.({ where: { id } }) || null;
  }

  async insertProcessInstance(data: any): Promise<any> {
    return (db as any).processinstance?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateProcessInstance(id: string, data: any): Promise<any> {
    return (db as any).processinstance?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeProcessInstance(id: string): Promise<boolean> {
    await (db as any).processinstance?.delete?.({ where: { id } });
    return true;
  }

  async queryUserTaskRecords(filter: BpmnFilterCriteria = {}): Promise<BpmnPagedResponse<any>> {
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
    const items = await (db as any).usertask?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).usertask?.count?.({ where }) || items.length;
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

  async getUserTaskById(id: string): Promise<any | null> {
    return (db as any).usertask?.findUnique?.({ where: { id } }) || null;
  }

  async insertUserTask(data: any): Promise<any> {
    return (db as any).usertask?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateUserTask(id: string, data: any): Promise<any> {
    return (db as any).usertask?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeUserTask(id: string): Promise<boolean> {
    await (db as any).usertask?.delete?.({ where: { id } });
    return true;
  }

  async queryGatewayNodeRecords(filter: BpmnFilterCriteria = {}): Promise<BpmnPagedResponse<any>> {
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
    const items = await (db as any).gatewaynode?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).gatewaynode?.count?.({ where }) || items.length;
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

  async getGatewayNodeById(id: string): Promise<any | null> {
    return (db as any).gatewaynode?.findUnique?.({ where: { id } }) || null;
  }

  async insertGatewayNode(data: any): Promise<any> {
    return (db as any).gatewaynode?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateGatewayNode(id: string, data: any): Promise<any> {
    return (db as any).gatewaynode?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeGatewayNode(id: string): Promise<boolean> {
    await (db as any).gatewaynode?.delete?.({ where: { id } });
    return true;
  }

  async querySequenceFlowRecords(filter: BpmnFilterCriteria = {}): Promise<BpmnPagedResponse<any>> {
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
    const items = await (db as any).sequenceflow?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).sequenceflow?.count?.({ where }) || items.length;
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

  async getSequenceFlowById(id: string): Promise<any | null> {
    return (db as any).sequenceflow?.findUnique?.({ where: { id } }) || null;
  }

  async insertSequenceFlow(data: any): Promise<any> {
    return (db as any).sequenceflow?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateSequenceFlow(id: string, data: any): Promise<any> {
    return (db as any).sequenceflow?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeSequenceFlow(id: string): Promise<boolean> {
    await (db as any).sequenceflow?.delete?.({ where: { id } });
    return true;
  }

  async queryTimerEventRecords(filter: BpmnFilterCriteria = {}): Promise<BpmnPagedResponse<any>> {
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
    const items = await (db as any).timerevent?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).timerevent?.count?.({ where }) || items.length;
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

  async getTimerEventById(id: string): Promise<any | null> {
    return (db as any).timerevent?.findUnique?.({ where: { id } }) || null;
  }

  async insertTimerEvent(data: any): Promise<any> {
    return (db as any).timerevent?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateTimerEvent(id: string, data: any): Promise<any> {
    return (db as any).timerevent?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeTimerEvent(id: string): Promise<boolean> {
    await (db as any).timerevent?.delete?.({ where: { id } });
    return true;
  }

  async queryBoundaryEventRecords(filter: BpmnFilterCriteria = {}): Promise<BpmnPagedResponse<any>> {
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
    const items = await (db as any).boundaryevent?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).boundaryevent?.count?.({ where }) || items.length;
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

  async getBoundaryEventById(id: string): Promise<any | null> {
    return (db as any).boundaryevent?.findUnique?.({ where: { id } }) || null;
  }

  async insertBoundaryEvent(data: any): Promise<any> {
    return (db as any).boundaryevent?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateBoundaryEvent(id: string, data: any): Promise<any> {
    return (db as any).boundaryevent?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeBoundaryEvent(id: string): Promise<boolean> {
    await (db as any).boundaryevent?.delete?.({ where: { id } });
    return true;
  }

  async queryVariableStoreRecords(filter: BpmnFilterCriteria = {}): Promise<BpmnPagedResponse<any>> {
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
    const items = await (db as any).variablestore?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).variablestore?.count?.({ where }) || items.length;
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

  async getVariableStoreById(id: string): Promise<any | null> {
    return (db as any).variablestore?.findUnique?.({ where: { id } }) || null;
  }

  async insertVariableStore(data: any): Promise<any> {
    return (db as any).variablestore?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateVariableStore(id: string, data: any): Promise<any> {
    return (db as any).variablestore?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeVariableStore(id: string): Promise<boolean> {
    await (db as any).variablestore?.delete?.({ where: { id } });
    return true;
  }

  async querySubProcessRecords(filter: BpmnFilterCriteria = {}): Promise<BpmnPagedResponse<any>> {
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
    const items = await (db as any).subprocess?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).subprocess?.count?.({ where }) || items.length;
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

  async getSubProcessById(id: string): Promise<any | null> {
    return (db as any).subprocess?.findUnique?.({ where: { id } }) || null;
  }

  async insertSubProcess(data: any): Promise<any> {
    return (db as any).subprocess?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateSubProcess(id: string, data: any): Promise<any> {
    return (db as any).subprocess?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeSubProcess(id: string): Promise<boolean> {
    await (db as any).subprocess?.delete?.({ where: { id } });
    return true;
  }

  async queryExecutionTraceRecords(filter: BpmnFilterCriteria = {}): Promise<BpmnPagedResponse<any>> {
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
    const items = await (db as any).executiontrace?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).executiontrace?.count?.({ where }) || items.length;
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

  async getExecutionTraceById(id: string): Promise<any | null> {
    return (db as any).executiontrace?.findUnique?.({ where: { id } }) || null;
  }

  async insertExecutionTrace(data: any): Promise<any> {
    return (db as any).executiontrace?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateExecutionTrace(id: string, data: any): Promise<any> {
    return (db as any).executiontrace?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeExecutionTrace(id: string): Promise<boolean> {
    await (db as any).executiontrace?.delete?.({ where: { id } });
    return true;
  }

}
