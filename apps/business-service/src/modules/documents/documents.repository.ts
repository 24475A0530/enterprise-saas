import { db } from '@enterprise/database';
import { DocumentsFilterCriteria, DocumentsPagedResponse } from './documents.types';
import { logger } from '@enterprise/logger-telemetry';

export class DocumentsRepository {
  async queryDocumentRecords(filter: DocumentsFilterCriteria = {}): Promise<DocumentsPagedResponse<any>> {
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
    const items = await (db as any).document?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).document?.count?.({ where }) || items.length;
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

  async getDocumentById(id: string): Promise<any | null> {
    return (db as any).document?.findUnique?.({ where: { id } }) || null;
  }

  async insertDocument(data: any): Promise<any> {
    return (db as any).document?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateDocument(id: string, data: any): Promise<any> {
    return (db as any).document?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeDocument(id: string): Promise<boolean> {
    await (db as any).document?.delete?.({ where: { id } });
    return true;
  }

  async queryFolderRecords(filter: DocumentsFilterCriteria = {}): Promise<DocumentsPagedResponse<any>> {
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
    const items = await (db as any).folder?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).folder?.count?.({ where }) || items.length;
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

  async getFolderById(id: string): Promise<any | null> {
    return (db as any).folder?.findUnique?.({ where: { id } }) || null;
  }

  async insertFolder(data: any): Promise<any> {
    return (db as any).folder?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateFolder(id: string, data: any): Promise<any> {
    return (db as any).folder?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeFolder(id: string): Promise<boolean> {
    await (db as any).folder?.delete?.({ where: { id } });
    return true;
  }

  async queryDocumentVersionRecords(filter: DocumentsFilterCriteria = {}): Promise<DocumentsPagedResponse<any>> {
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
    const items = await (db as any).documentversion?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).documentversion?.count?.({ where }) || items.length;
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

  async getDocumentVersionById(id: string): Promise<any | null> {
    return (db as any).documentversion?.findUnique?.({ where: { id } }) || null;
  }

  async insertDocumentVersion(data: any): Promise<any> {
    return (db as any).documentversion?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateDocumentVersion(id: string, data: any): Promise<any> {
    return (db as any).documentversion?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeDocumentVersion(id: string): Promise<boolean> {
    await (db as any).documentversion?.delete?.({ where: { id } });
    return true;
  }

  async queryDigitalSignatureRecords(filter: DocumentsFilterCriteria = {}): Promise<DocumentsPagedResponse<any>> {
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
    const items = await (db as any).digitalsignature?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).digitalsignature?.count?.({ where }) || items.length;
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

  async getDigitalSignatureById(id: string): Promise<any | null> {
    return (db as any).digitalsignature?.findUnique?.({ where: { id } }) || null;
  }

  async insertDigitalSignature(data: any): Promise<any> {
    return (db as any).digitalsignature?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateDigitalSignature(id: string, data: any): Promise<any> {
    return (db as any).digitalsignature?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeDigitalSignature(id: string): Promise<boolean> {
    await (db as any).digitalsignature?.delete?.({ where: { id } });
    return true;
  }

  async querySignatureRecipientRecords(filter: DocumentsFilterCriteria = {}): Promise<DocumentsPagedResponse<any>> {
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
    const items = await (db as any).signaturerecipient?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).signaturerecipient?.count?.({ where }) || items.length;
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

  async getSignatureRecipientById(id: string): Promise<any | null> {
    return (db as any).signaturerecipient?.findUnique?.({ where: { id } }) || null;
  }

  async insertSignatureRecipient(data: any): Promise<any> {
    return (db as any).signaturerecipient?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateSignatureRecipient(id: string, data: any): Promise<any> {
    return (db as any).signaturerecipient?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeSignatureRecipient(id: string): Promise<boolean> {
    await (db as any).signaturerecipient?.delete?.({ where: { id } });
    return true;
  }

  async queryDocumentTagRecords(filter: DocumentsFilterCriteria = {}): Promise<DocumentsPagedResponse<any>> {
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
    const items = await (db as any).documenttag?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).documenttag?.count?.({ where }) || items.length;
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

  async getDocumentTagById(id: string): Promise<any | null> {
    return (db as any).documenttag?.findUnique?.({ where: { id } }) || null;
  }

  async insertDocumentTag(data: any): Promise<any> {
    return (db as any).documenttag?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateDocumentTag(id: string, data: any): Promise<any> {
    return (db as any).documenttag?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeDocumentTag(id: string): Promise<boolean> {
    await (db as any).documenttag?.delete?.({ where: { id } });
    return true;
  }

  async queryAccessPermissionRecords(filter: DocumentsFilterCriteria = {}): Promise<DocumentsPagedResponse<any>> {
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
    const items = await (db as any).accesspermission?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).accesspermission?.count?.({ where }) || items.length;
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

  async getAccessPermissionById(id: string): Promise<any | null> {
    return (db as any).accesspermission?.findUnique?.({ where: { id } }) || null;
  }

  async insertAccessPermission(data: any): Promise<any> {
    return (db as any).accesspermission?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateAccessPermission(id: string, data: any): Promise<any> {
    return (db as any).accesspermission?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeAccessPermission(id: string): Promise<boolean> {
    await (db as any).accesspermission?.delete?.({ where: { id } });
    return true;
  }

  async queryWatermarkPolicyRecords(filter: DocumentsFilterCriteria = {}): Promise<DocumentsPagedResponse<any>> {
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
    const items = await (db as any).watermarkpolicy?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).watermarkpolicy?.count?.({ where }) || items.length;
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

  async getWatermarkPolicyById(id: string): Promise<any | null> {
    return (db as any).watermarkpolicy?.findUnique?.({ where: { id } }) || null;
  }

  async insertWatermarkPolicy(data: any): Promise<any> {
    return (db as any).watermarkpolicy?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateWatermarkPolicy(id: string, data: any): Promise<any> {
    return (db as any).watermarkpolicy?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeWatermarkPolicy(id: string): Promise<boolean> {
    await (db as any).watermarkpolicy?.delete?.({ where: { id } });
    return true;
  }

  async queryOcrExtractionRecords(filter: DocumentsFilterCriteria = {}): Promise<DocumentsPagedResponse<any>> {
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
    const items = await (db as any).ocrextraction?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).ocrextraction?.count?.({ where }) || items.length;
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

  async getOcrExtractionById(id: string): Promise<any | null> {
    return (db as any).ocrextraction?.findUnique?.({ where: { id } }) || null;
  }

  async insertOcrExtraction(data: any): Promise<any> {
    return (db as any).ocrextraction?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateOcrExtraction(id: string, data: any): Promise<any> {
    return (db as any).ocrextraction?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeOcrExtraction(id: string): Promise<boolean> {
    await (db as any).ocrextraction?.delete?.({ where: { id } });
    return true;
  }

  async queryDocumentAuditRecords(filter: DocumentsFilterCriteria = {}): Promise<DocumentsPagedResponse<any>> {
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
    const items = await (db as any).documentaudit?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).documentaudit?.count?.({ where }) || items.length;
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

  async getDocumentAuditById(id: string): Promise<any | null> {
    return (db as any).documentaudit?.findUnique?.({ where: { id } }) || null;
  }

  async insertDocumentAudit(data: any): Promise<any> {
    return (db as any).documentaudit?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateDocumentAudit(id: string, data: any): Promise<any> {
    return (db as any).documentaudit?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeDocumentAudit(id: string): Promise<boolean> {
    await (db as any).documentaudit?.delete?.({ where: { id } });
    return true;
  }

}
