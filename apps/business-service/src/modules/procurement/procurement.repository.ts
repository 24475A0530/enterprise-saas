import { db } from '@enterprise/database';
import { ProcurementFilterCriteria, ProcurementPagedResponse } from './procurement.types';
import { logger } from '@enterprise/logger-telemetry';

export class ProcurementRepository {
  async queryRequisitionRecords(filter: ProcurementFilterCriteria = {}): Promise<ProcurementPagedResponse<any>> {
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
    const items = await (db as any).requisition?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).requisition?.count?.({ where }) || items.length;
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

  async getRequisitionById(id: string): Promise<any | null> {
    return (db as any).requisition?.findUnique?.({ where: { id } }) || null;
  }

  async insertRequisition(data: any): Promise<any> {
    return (db as any).requisition?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateRequisition(id: string, data: any): Promise<any> {
    return (db as any).requisition?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeRequisition(id: string): Promise<boolean> {
    await (db as any).requisition?.delete?.({ where: { id } });
    return true;
  }

  async queryRfqRequestRecords(filter: ProcurementFilterCriteria = {}): Promise<ProcurementPagedResponse<any>> {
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
    const items = await (db as any).rfqrequest?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).rfqrequest?.count?.({ where }) || items.length;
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

  async getRfqRequestById(id: string): Promise<any | null> {
    return (db as any).rfqrequest?.findUnique?.({ where: { id } }) || null;
  }

  async insertRfqRequest(data: any): Promise<any> {
    return (db as any).rfqrequest?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateRfqRequest(id: string, data: any): Promise<any> {
    return (db as any).rfqrequest?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeRfqRequest(id: string): Promise<boolean> {
    await (db as any).rfqrequest?.delete?.({ where: { id } });
    return true;
  }

  async queryVendorQuoteRecords(filter: ProcurementFilterCriteria = {}): Promise<ProcurementPagedResponse<any>> {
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
    const items = await (db as any).vendorquote?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).vendorquote?.count?.({ where }) || items.length;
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

  async getVendorQuoteById(id: string): Promise<any | null> {
    return (db as any).vendorquote?.findUnique?.({ where: { id } }) || null;
  }

  async insertVendorQuote(data: any): Promise<any> {
    return (db as any).vendorquote?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateVendorQuote(id: string, data: any): Promise<any> {
    return (db as any).vendorquote?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeVendorQuote(id: string): Promise<boolean> {
    await (db as any).vendorquote?.delete?.({ where: { id } });
    return true;
  }

  async queryPurchaseContractRecords(filter: ProcurementFilterCriteria = {}): Promise<ProcurementPagedResponse<any>> {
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
    const items = await (db as any).purchasecontract?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).purchasecontract?.count?.({ where }) || items.length;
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

  async getPurchaseContractById(id: string): Promise<any | null> {
    return (db as any).purchasecontract?.findUnique?.({ where: { id } }) || null;
  }

  async insertPurchaseContract(data: any): Promise<any> {
    return (db as any).purchasecontract?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updatePurchaseContract(id: string, data: any): Promise<any> {
    return (db as any).purchasecontract?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removePurchaseContract(id: string): Promise<boolean> {
    await (db as any).purchasecontract?.delete?.({ where: { id } });
    return true;
  }

  async queryGoodsReceiptRecords(filter: ProcurementFilterCriteria = {}): Promise<ProcurementPagedResponse<any>> {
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
    const items = await (db as any).goodsreceipt?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).goodsreceipt?.count?.({ where }) || items.length;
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

  async getGoodsReceiptById(id: string): Promise<any | null> {
    return (db as any).goodsreceipt?.findUnique?.({ where: { id } }) || null;
  }

  async insertGoodsReceipt(data: any): Promise<any> {
    return (db as any).goodsreceipt?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateGoodsReceipt(id: string, data: any): Promise<any> {
    return (db as any).goodsreceipt?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeGoodsReceipt(id: string): Promise<boolean> {
    await (db as any).goodsreceipt?.delete?.({ where: { id } });
    return true;
  }

  async queryVendorScorecardRecords(filter: ProcurementFilterCriteria = {}): Promise<ProcurementPagedResponse<any>> {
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
    const items = await (db as any).vendorscorecard?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).vendorscorecard?.count?.({ where }) || items.length;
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

  async getVendorScorecardById(id: string): Promise<any | null> {
    return (db as any).vendorscorecard?.findUnique?.({ where: { id } }) || null;
  }

  async insertVendorScorecard(data: any): Promise<any> {
    return (db as any).vendorscorecard?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateVendorScorecard(id: string, data: any): Promise<any> {
    return (db as any).vendorscorecard?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeVendorScorecard(id: string): Promise<boolean> {
    await (db as any).vendorscorecard?.delete?.({ where: { id } });
    return true;
  }

  async querySpendCategoryRecords(filter: ProcurementFilterCriteria = {}): Promise<ProcurementPagedResponse<any>> {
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
    const items = await (db as any).spendcategory?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).spendcategory?.count?.({ where }) || items.length;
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

  async getSpendCategoryById(id: string): Promise<any | null> {
    return (db as any).spendcategory?.findUnique?.({ where: { id } }) || null;
  }

  async insertSpendCategory(data: any): Promise<any> {
    return (db as any).spendcategory?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateSpendCategory(id: string, data: any): Promise<any> {
    return (db as any).spendcategory?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeSpendCategory(id: string): Promise<boolean> {
    await (db as any).spendcategory?.delete?.({ where: { id } });
    return true;
  }

  async queryApprovalThresholdRecords(filter: ProcurementFilterCriteria = {}): Promise<ProcurementPagedResponse<any>> {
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
    const items = await (db as any).approvalthreshold?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).approvalthreshold?.count?.({ where }) || items.length;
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

  async getApprovalThresholdById(id: string): Promise<any | null> {
    return (db as any).approvalthreshold?.findUnique?.({ where: { id } }) || null;
  }

  async insertApprovalThreshold(data: any): Promise<any> {
    return (db as any).approvalthreshold?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateApprovalThreshold(id: string, data: any): Promise<any> {
    return (db as any).approvalthreshold?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeApprovalThreshold(id: string): Promise<boolean> {
    await (db as any).approvalthreshold?.delete?.({ where: { id } });
    return true;
  }

  async queryVendorCatalogRecords(filter: ProcurementFilterCriteria = {}): Promise<ProcurementPagedResponse<any>> {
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
    const items = await (db as any).vendorcatalog?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).vendorcatalog?.count?.({ where }) || items.length;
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

  async getVendorCatalogById(id: string): Promise<any | null> {
    return (db as any).vendorcatalog?.findUnique?.({ where: { id } }) || null;
  }

  async insertVendorCatalog(data: any): Promise<any> {
    return (db as any).vendorcatalog?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateVendorCatalog(id: string, data: any): Promise<any> {
    return (db as any).vendorcatalog?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeVendorCatalog(id: string): Promise<boolean> {
    await (db as any).vendorcatalog?.delete?.({ where: { id } });
    return true;
  }

  async queryPaymentTermRecords(filter: ProcurementFilterCriteria = {}): Promise<ProcurementPagedResponse<any>> {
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
    const items = await (db as any).paymentterm?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).paymentterm?.count?.({ where }) || items.length;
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

  async getPaymentTermById(id: string): Promise<any | null> {
    return (db as any).paymentterm?.findUnique?.({ where: { id } }) || null;
  }

  async insertPaymentTerm(data: any): Promise<any> {
    return (db as any).paymentterm?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updatePaymentTerm(id: string, data: any): Promise<any> {
    return (db as any).paymentterm?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removePaymentTerm(id: string): Promise<boolean> {
    await (db as any).paymentterm?.delete?.({ where: { id } });
    return true;
  }

}
