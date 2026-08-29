import { db } from '@enterprise/database';
import { FinanceFilterCriteria, FinancePagedResponse } from './finance.types';
import { logger } from '@enterprise/logger-telemetry';

export class FinanceRepository {
  async queryGeneralLedgerRecords(filter: FinanceFilterCriteria = {}): Promise<FinancePagedResponse<any>> {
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
    const items = await (db as any).generalledger?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).generalledger?.count?.({ where }) || items.length;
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

  async getGeneralLedgerById(id: string): Promise<any | null> {
    return (db as any).generalledger?.findUnique?.({ where: { id } }) || null;
  }

  async insertGeneralLedger(data: any): Promise<any> {
    return (db as any).generalledger?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateGeneralLedger(id: string, data: any): Promise<any> {
    return (db as any).generalledger?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeGeneralLedger(id: string): Promise<boolean> {
    await (db as any).generalledger?.delete?.({ where: { id } });
    return true;
  }

  async queryJournalEntryRecords(filter: FinanceFilterCriteria = {}): Promise<FinancePagedResponse<any>> {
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
    const items = await (db as any).journalentry?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).journalentry?.count?.({ where }) || items.length;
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

  async getJournalEntryById(id: string): Promise<any | null> {
    return (db as any).journalentry?.findUnique?.({ where: { id } }) || null;
  }

  async insertJournalEntry(data: any): Promise<any> {
    return (db as any).journalentry?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateJournalEntry(id: string, data: any): Promise<any> {
    return (db as any).journalentry?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeJournalEntry(id: string): Promise<boolean> {
    await (db as any).journalentry?.delete?.({ where: { id } });
    return true;
  }

  async queryAccountChartRecords(filter: FinanceFilterCriteria = {}): Promise<FinancePagedResponse<any>> {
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
    const items = await (db as any).accountchart?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).accountchart?.count?.({ where }) || items.length;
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

  async getAccountChartById(id: string): Promise<any | null> {
    return (db as any).accountchart?.findUnique?.({ where: { id } }) || null;
  }

  async insertAccountChart(data: any): Promise<any> {
    return (db as any).accountchart?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateAccountChart(id: string, data: any): Promise<any> {
    return (db as any).accountchart?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeAccountChart(id: string): Promise<boolean> {
    await (db as any).accountchart?.delete?.({ where: { id } });
    return true;
  }

  async queryFiscalYearRecords(filter: FinanceFilterCriteria = {}): Promise<FinancePagedResponse<any>> {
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
    const items = await (db as any).fiscalyear?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).fiscalyear?.count?.({ where }) || items.length;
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

  async getFiscalYearById(id: string): Promise<any | null> {
    return (db as any).fiscalyear?.findUnique?.({ where: { id } }) || null;
  }

  async insertFiscalYear(data: any): Promise<any> {
    return (db as any).fiscalyear?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateFiscalYear(id: string, data: any): Promise<any> {
    return (db as any).fiscalyear?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeFiscalYear(id: string): Promise<boolean> {
    await (db as any).fiscalyear?.delete?.({ where: { id } });
    return true;
  }

  async queryTaxJurisdictionRecords(filter: FinanceFilterCriteria = {}): Promise<FinancePagedResponse<any>> {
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
    const items = await (db as any).taxjurisdiction?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).taxjurisdiction?.count?.({ where }) || items.length;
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

  async getTaxJurisdictionById(id: string): Promise<any | null> {
    return (db as any).taxjurisdiction?.findUnique?.({ where: { id } }) || null;
  }

  async insertTaxJurisdiction(data: any): Promise<any> {
    return (db as any).taxjurisdiction?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateTaxJurisdiction(id: string, data: any): Promise<any> {
    return (db as any).taxjurisdiction?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeTaxJurisdiction(id: string): Promise<boolean> {
    await (db as any).taxjurisdiction?.delete?.({ where: { id } });
    return true;
  }

  async queryBalanceSheetRecords(filter: FinanceFilterCriteria = {}): Promise<FinancePagedResponse<any>> {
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
    const items = await (db as any).balancesheet?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).balancesheet?.count?.({ where }) || items.length;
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

  async getBalanceSheetById(id: string): Promise<any | null> {
    return (db as any).balancesheet?.findUnique?.({ where: { id } }) || null;
  }

  async insertBalanceSheet(data: any): Promise<any> {
    return (db as any).balancesheet?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateBalanceSheet(id: string, data: any): Promise<any> {
    return (db as any).balancesheet?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeBalanceSheet(id: string): Promise<boolean> {
    await (db as any).balancesheet?.delete?.({ where: { id } });
    return true;
  }

  async queryCashFlowStatementRecords(filter: FinanceFilterCriteria = {}): Promise<FinancePagedResponse<any>> {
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
    const items = await (db as any).cashflowstatement?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).cashflowstatement?.count?.({ where }) || items.length;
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

  async getCashFlowStatementById(id: string): Promise<any | null> {
    return (db as any).cashflowstatement?.findUnique?.({ where: { id } }) || null;
  }

  async insertCashFlowStatement(data: any): Promise<any> {
    return (db as any).cashflowstatement?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateCashFlowStatement(id: string, data: any): Promise<any> {
    return (db as any).cashflowstatement?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeCashFlowStatement(id: string): Promise<boolean> {
    await (db as any).cashflowstatement?.delete?.({ where: { id } });
    return true;
  }

  async queryReconciliationJobRecords(filter: FinanceFilterCriteria = {}): Promise<FinancePagedResponse<any>> {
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
    const items = await (db as any).reconciliationjob?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).reconciliationjob?.count?.({ where }) || items.length;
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

  async getReconciliationJobById(id: string): Promise<any | null> {
    return (db as any).reconciliationjob?.findUnique?.({ where: { id } }) || null;
  }

  async insertReconciliationJob(data: any): Promise<any> {
    return (db as any).reconciliationjob?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateReconciliationJob(id: string, data: any): Promise<any> {
    return (db as any).reconciliationjob?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeReconciliationJob(id: string): Promise<boolean> {
    await (db as any).reconciliationjob?.delete?.({ where: { id } });
    return true;
  }

  async queryCurrencyRateRecords(filter: FinanceFilterCriteria = {}): Promise<FinancePagedResponse<any>> {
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
    const items = await (db as any).currencyrate?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).currencyrate?.count?.({ where }) || items.length;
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

  async getCurrencyRateById(id: string): Promise<any | null> {
    return (db as any).currencyrate?.findUnique?.({ where: { id } }) || null;
  }

  async insertCurrencyRate(data: any): Promise<any> {
    return (db as any).currencyrate?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateCurrencyRate(id: string, data: any): Promise<any> {
    return (db as any).currencyrate?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeCurrencyRate(id: string): Promise<boolean> {
    await (db as any).currencyrate?.delete?.({ where: { id } });
    return true;
  }

  async queryBankFeedRecords(filter: FinanceFilterCriteria = {}): Promise<FinancePagedResponse<any>> {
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
    const items = await (db as any).bankfeed?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).bankfeed?.count?.({ where }) || items.length;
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

  async getBankFeedById(id: string): Promise<any | null> {
    return (db as any).bankfeed?.findUnique?.({ where: { id } }) || null;
  }

  async insertBankFeed(data: any): Promise<any> {
    return (db as any).bankfeed?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateBankFeed(id: string, data: any): Promise<any> {
    return (db as any).bankfeed?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeBankFeed(id: string): Promise<boolean> {
    await (db as any).bankfeed?.delete?.({ where: { id } });
    return true;
  }

}
