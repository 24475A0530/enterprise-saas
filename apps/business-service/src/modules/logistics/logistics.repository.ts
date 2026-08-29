import { db } from '@enterprise/database';
import { LogisticsFilterCriteria, LogisticsPagedResponse } from './logistics.types';
import { logger } from '@enterprise/logger-telemetry';

export class LogisticsRepository {
  async queryFleetVehicleRecords(filter: LogisticsFilterCriteria = {}): Promise<LogisticsPagedResponse<any>> {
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
    const items = await (db as any).fleetvehicle?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).fleetvehicle?.count?.({ where }) || items.length;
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

  async getFleetVehicleById(id: string): Promise<any | null> {
    return (db as any).fleetvehicle?.findUnique?.({ where: { id } }) || null;
  }

  async insertFleetVehicle(data: any): Promise<any> {
    return (db as any).fleetvehicle?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateFleetVehicle(id: string, data: any): Promise<any> {
    return (db as any).fleetvehicle?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeFleetVehicle(id: string): Promise<boolean> {
    await (db as any).fleetvehicle?.delete?.({ where: { id } });
    return true;
  }

  async queryDriverRecords(filter: LogisticsFilterCriteria = {}): Promise<LogisticsPagedResponse<any>> {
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
    const items = await (db as any).driver?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).driver?.count?.({ where }) || items.length;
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

  async getDriverById(id: string): Promise<any | null> {
    return (db as any).driver?.findUnique?.({ where: { id } }) || null;
  }

  async insertDriver(data: any): Promise<any> {
    return (db as any).driver?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateDriver(id: string, data: any): Promise<any> {
    return (db as any).driver?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeDriver(id: string): Promise<boolean> {
    await (db as any).driver?.delete?.({ where: { id } });
    return true;
  }

  async queryDeliveryRouteRecords(filter: LogisticsFilterCriteria = {}): Promise<LogisticsPagedResponse<any>> {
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
    const items = await (db as any).deliveryroute?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).deliveryroute?.count?.({ where }) || items.length;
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

  async getDeliveryRouteById(id: string): Promise<any | null> {
    return (db as any).deliveryroute?.findUnique?.({ where: { id } }) || null;
  }

  async insertDeliveryRoute(data: any): Promise<any> {
    return (db as any).deliveryroute?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateDeliveryRoute(id: string, data: any): Promise<any> {
    return (db as any).deliveryroute?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeDeliveryRoute(id: string): Promise<boolean> {
    await (db as any).deliveryroute?.delete?.({ where: { id } });
    return true;
  }

  async queryDispatchJobRecords(filter: LogisticsFilterCriteria = {}): Promise<LogisticsPagedResponse<any>> {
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
    const items = await (db as any).dispatchjob?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).dispatchjob?.count?.({ where }) || items.length;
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

  async getDispatchJobById(id: string): Promise<any | null> {
    return (db as any).dispatchjob?.findUnique?.({ where: { id } }) || null;
  }

  async insertDispatchJob(data: any): Promise<any> {
    return (db as any).dispatchjob?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateDispatchJob(id: string, data: any): Promise<any> {
    return (db as any).dispatchjob?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeDispatchJob(id: string): Promise<boolean> {
    await (db as any).dispatchjob?.delete?.({ where: { id } });
    return true;
  }

  async queryWaypointRecords(filter: LogisticsFilterCriteria = {}): Promise<LogisticsPagedResponse<any>> {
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
    const items = await (db as any).waypoint?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).waypoint?.count?.({ where }) || items.length;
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

  async getWaypointById(id: string): Promise<any | null> {
    return (db as any).waypoint?.findUnique?.({ where: { id } }) || null;
  }

  async insertWaypoint(data: any): Promise<any> {
    return (db as any).waypoint?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateWaypoint(id: string, data: any): Promise<any> {
    return (db as any).waypoint?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeWaypoint(id: string): Promise<boolean> {
    await (db as any).waypoint?.delete?.({ where: { id } });
    return true;
  }

  async queryFuelLogRecords(filter: LogisticsFilterCriteria = {}): Promise<LogisticsPagedResponse<any>> {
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
    const items = await (db as any).fuellog?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).fuellog?.count?.({ where }) || items.length;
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

  async getFuelLogById(id: string): Promise<any | null> {
    return (db as any).fuellog?.findUnique?.({ where: { id } }) || null;
  }

  async insertFuelLog(data: any): Promise<any> {
    return (db as any).fuellog?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateFuelLog(id: string, data: any): Promise<any> {
    return (db as any).fuellog?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeFuelLog(id: string): Promise<boolean> {
    await (db as any).fuellog?.delete?.({ where: { id } });
    return true;
  }

  async queryMaintenanceRecordRecords(filter: LogisticsFilterCriteria = {}): Promise<LogisticsPagedResponse<any>> {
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
    const items = await (db as any).maintenancerecord?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).maintenancerecord?.count?.({ where }) || items.length;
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

  async getMaintenanceRecordById(id: string): Promise<any | null> {
    return (db as any).maintenancerecord?.findUnique?.({ where: { id } }) || null;
  }

  async insertMaintenanceRecord(data: any): Promise<any> {
    return (db as any).maintenancerecord?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateMaintenanceRecord(id: string, data: any): Promise<any> {
    return (db as any).maintenancerecord?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeMaintenanceRecord(id: string): Promise<boolean> {
    await (db as any).maintenancerecord?.delete?.({ where: { id } });
    return true;
  }

  async queryGeofenceAreaRecords(filter: LogisticsFilterCriteria = {}): Promise<LogisticsPagedResponse<any>> {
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
    const items = await (db as any).geofencearea?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).geofencearea?.count?.({ where }) || items.length;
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

  async getGeofenceAreaById(id: string): Promise<any | null> {
    return (db as any).geofencearea?.findUnique?.({ where: { id } }) || null;
  }

  async insertGeofenceArea(data: any): Promise<any> {
    return (db as any).geofencearea?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateGeofenceArea(id: string, data: any): Promise<any> {
    return (db as any).geofencearea?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeGeofenceArea(id: string): Promise<boolean> {
    await (db as any).geofencearea?.delete?.({ where: { id } });
    return true;
  }

  async queryDeliveryProofRecords(filter: LogisticsFilterCriteria = {}): Promise<LogisticsPagedResponse<any>> {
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
    const items = await (db as any).deliveryproof?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).deliveryproof?.count?.({ where }) || items.length;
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

  async getDeliveryProofById(id: string): Promise<any | null> {
    return (db as any).deliveryproof?.findUnique?.({ where: { id } }) || null;
  }

  async insertDeliveryProof(data: any): Promise<any> {
    return (db as any).deliveryproof?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateDeliveryProof(id: string, data: any): Promise<any> {
    return (db as any).deliveryproof?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeDeliveryProof(id: string): Promise<boolean> {
    await (db as any).deliveryproof?.delete?.({ where: { id } });
    return true;
  }

  async queryCarrierRateRecords(filter: LogisticsFilterCriteria = {}): Promise<LogisticsPagedResponse<any>> {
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
    const items = await (db as any).carrierrate?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).carrierrate?.count?.({ where }) || items.length;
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

  async getCarrierRateById(id: string): Promise<any | null> {
    return (db as any).carrierrate?.findUnique?.({ where: { id } }) || null;
  }

  async insertCarrierRate(data: any): Promise<any> {
    return (db as any).carrierrate?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateCarrierRate(id: string, data: any): Promise<any> {
    return (db as any).carrierrate?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeCarrierRate(id: string): Promise<boolean> {
    await (db as any).carrierrate?.delete?.({ where: { id } });
    return true;
  }

}
