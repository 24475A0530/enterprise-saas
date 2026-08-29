import { db } from '@enterprise/database';
import { AnalyticsFilterOptions, AnalyticsPaginationResult } from './analytics.types';

export class AnalyticsRepository {
  async findManyDashboards(filter: AnalyticsFilterOptions = {}): Promise<AnalyticsPaginationResult<any>> {
    const limit = filter.limit || 50;
    const offset = filter.offset || 0;
    const whereClause: any = {};
    if (filter.status) whereClause.status = filter.status;
    if (filter.search) {
      whereClause.OR = [
        { name: { contains: filter.search, mode: 'insensitive' } },
        { title: { contains: filter.search, mode: 'insensitive' } }
      ];
    }
    const items = await (db as any).dashboard?.findMany?.({
      where: whereClause,
      take: limit,
      skip: offset,
      orderBy: { createdAt: filter.sortOrder || 'desc' }
    }) || [];
    const total = await (db as any).dashboard?.count?.({ where: whereClause }) || items.length;
    return {
      data: items,
      total,
      page: Math.floor(offset / limit) + 1,
      pageSize: limit,
      totalPages: Math.ceil(total / limit)
    };
  }

  async findDashboardById(id: string): Promise<any | null> {
    return (db as any).dashboard?.findUnique?.({ where: { id } }) || null;
  }

  async createDashboard(dto: any): Promise<any> {
    return (db as any).dashboard?.create?.({ data: dto }) || { id: 'mock_' + Date.now(), ...dto, createdAt: new Date(), updatedAt: new Date() };
  }

  async updateDashboard(id: string, dto: any): Promise<any> {
    return (db as any).dashboard?.update?.({ where: { id }, data: dto }) || { id, ...dto, updatedAt: new Date() };
  }

  async deleteDashboard(id: string): Promise<boolean> {
    await (db as any).dashboard?.delete?.({ where: { id } });
    return true;
  }

  async findManyWidgets(filter: AnalyticsFilterOptions = {}): Promise<AnalyticsPaginationResult<any>> {
    const limit = filter.limit || 50;
    const offset = filter.offset || 0;
    const whereClause: any = {};
    if (filter.status) whereClause.status = filter.status;
    if (filter.search) {
      whereClause.OR = [
        { name: { contains: filter.search, mode: 'insensitive' } },
        { title: { contains: filter.search, mode: 'insensitive' } }
      ];
    }
    const items = await (db as any).widget?.findMany?.({
      where: whereClause,
      take: limit,
      skip: offset,
      orderBy: { createdAt: filter.sortOrder || 'desc' }
    }) || [];
    const total = await (db as any).widget?.count?.({ where: whereClause }) || items.length;
    return {
      data: items,
      total,
      page: Math.floor(offset / limit) + 1,
      pageSize: limit,
      totalPages: Math.ceil(total / limit)
    };
  }

  async findWidgetById(id: string): Promise<any | null> {
    return (db as any).widget?.findUnique?.({ where: { id } }) || null;
  }

  async createWidget(dto: any): Promise<any> {
    return (db as any).widget?.create?.({ data: dto }) || { id: 'mock_' + Date.now(), ...dto, createdAt: new Date(), updatedAt: new Date() };
  }

  async updateWidget(id: string, dto: any): Promise<any> {
    return (db as any).widget?.update?.({ where: { id }, data: dto }) || { id, ...dto, updatedAt: new Date() };
  }

  async deleteWidget(id: string): Promise<boolean> {
    await (db as any).widget?.delete?.({ where: { id } });
    return true;
  }

  async findManyMetricDefinitions(filter: AnalyticsFilterOptions = {}): Promise<AnalyticsPaginationResult<any>> {
    const limit = filter.limit || 50;
    const offset = filter.offset || 0;
    const whereClause: any = {};
    if (filter.status) whereClause.status = filter.status;
    if (filter.search) {
      whereClause.OR = [
        { name: { contains: filter.search, mode: 'insensitive' } },
        { title: { contains: filter.search, mode: 'insensitive' } }
      ];
    }
    const items = await (db as any).metricdefinition?.findMany?.({
      where: whereClause,
      take: limit,
      skip: offset,
      orderBy: { createdAt: filter.sortOrder || 'desc' }
    }) || [];
    const total = await (db as any).metricdefinition?.count?.({ where: whereClause }) || items.length;
    return {
      data: items,
      total,
      page: Math.floor(offset / limit) + 1,
      pageSize: limit,
      totalPages: Math.ceil(total / limit)
    };
  }

  async findMetricDefinitionById(id: string): Promise<any | null> {
    return (db as any).metricdefinition?.findUnique?.({ where: { id } }) || null;
  }

  async createMetricDefinition(dto: any): Promise<any> {
    return (db as any).metricdefinition?.create?.({ data: dto }) || { id: 'mock_' + Date.now(), ...dto, createdAt: new Date(), updatedAt: new Date() };
  }

  async updateMetricDefinition(id: string, dto: any): Promise<any> {
    return (db as any).metricdefinition?.update?.({ where: { id }, data: dto }) || { id, ...dto, updatedAt: new Date() };
  }

  async deleteMetricDefinition(id: string): Promise<boolean> {
    await (db as any).metricdefinition?.delete?.({ where: { id } });
    return true;
  }

  async findManyQueryTemplates(filter: AnalyticsFilterOptions = {}): Promise<AnalyticsPaginationResult<any>> {
    const limit = filter.limit || 50;
    const offset = filter.offset || 0;
    const whereClause: any = {};
    if (filter.status) whereClause.status = filter.status;
    if (filter.search) {
      whereClause.OR = [
        { name: { contains: filter.search, mode: 'insensitive' } },
        { title: { contains: filter.search, mode: 'insensitive' } }
      ];
    }
    const items = await (db as any).querytemplate?.findMany?.({
      where: whereClause,
      take: limit,
      skip: offset,
      orderBy: { createdAt: filter.sortOrder || 'desc' }
    }) || [];
    const total = await (db as any).querytemplate?.count?.({ where: whereClause }) || items.length;
    return {
      data: items,
      total,
      page: Math.floor(offset / limit) + 1,
      pageSize: limit,
      totalPages: Math.ceil(total / limit)
    };
  }

  async findQueryTemplateById(id: string): Promise<any | null> {
    return (db as any).querytemplate?.findUnique?.({ where: { id } }) || null;
  }

  async createQueryTemplate(dto: any): Promise<any> {
    return (db as any).querytemplate?.create?.({ data: dto }) || { id: 'mock_' + Date.now(), ...dto, createdAt: new Date(), updatedAt: new Date() };
  }

  async updateQueryTemplate(id: string, dto: any): Promise<any> {
    return (db as any).querytemplate?.update?.({ where: { id }, data: dto }) || { id, ...dto, updatedAt: new Date() };
  }

  async deleteQueryTemplate(id: string): Promise<boolean> {
    await (db as any).querytemplate?.delete?.({ where: { id } });
    return true;
  }

  async findManySavedReports(filter: AnalyticsFilterOptions = {}): Promise<AnalyticsPaginationResult<any>> {
    const limit = filter.limit || 50;
    const offset = filter.offset || 0;
    const whereClause: any = {};
    if (filter.status) whereClause.status = filter.status;
    if (filter.search) {
      whereClause.OR = [
        { name: { contains: filter.search, mode: 'insensitive' } },
        { title: { contains: filter.search, mode: 'insensitive' } }
      ];
    }
    const items = await (db as any).savedreport?.findMany?.({
      where: whereClause,
      take: limit,
      skip: offset,
      orderBy: { createdAt: filter.sortOrder || 'desc' }
    }) || [];
    const total = await (db as any).savedreport?.count?.({ where: whereClause }) || items.length;
    return {
      data: items,
      total,
      page: Math.floor(offset / limit) + 1,
      pageSize: limit,
      totalPages: Math.ceil(total / limit)
    };
  }

  async findSavedReportById(id: string): Promise<any | null> {
    return (db as any).savedreport?.findUnique?.({ where: { id } }) || null;
  }

  async createSavedReport(dto: any): Promise<any> {
    return (db as any).savedreport?.create?.({ data: dto }) || { id: 'mock_' + Date.now(), ...dto, createdAt: new Date(), updatedAt: new Date() };
  }

  async updateSavedReport(id: string, dto: any): Promise<any> {
    return (db as any).savedreport?.update?.({ where: { id }, data: dto }) || { id, ...dto, updatedAt: new Date() };
  }

  async deleteSavedReport(id: string): Promise<boolean> {
    await (db as any).savedreport?.delete?.({ where: { id } });
    return true;
  }

  async findManyExportJobs(filter: AnalyticsFilterOptions = {}): Promise<AnalyticsPaginationResult<any>> {
    const limit = filter.limit || 50;
    const offset = filter.offset || 0;
    const whereClause: any = {};
    if (filter.status) whereClause.status = filter.status;
    if (filter.search) {
      whereClause.OR = [
        { name: { contains: filter.search, mode: 'insensitive' } },
        { title: { contains: filter.search, mode: 'insensitive' } }
      ];
    }
    const items = await (db as any).exportjob?.findMany?.({
      where: whereClause,
      take: limit,
      skip: offset,
      orderBy: { createdAt: filter.sortOrder || 'desc' }
    }) || [];
    const total = await (db as any).exportjob?.count?.({ where: whereClause }) || items.length;
    return {
      data: items,
      total,
      page: Math.floor(offset / limit) + 1,
      pageSize: limit,
      totalPages: Math.ceil(total / limit)
    };
  }

  async findExportJobById(id: string): Promise<any | null> {
    return (db as any).exportjob?.findUnique?.({ where: { id } }) || null;
  }

  async createExportJob(dto: any): Promise<any> {
    return (db as any).exportjob?.create?.({ data: dto }) || { id: 'mock_' + Date.now(), ...dto, createdAt: new Date(), updatedAt: new Date() };
  }

  async updateExportJob(id: string, dto: any): Promise<any> {
    return (db as any).exportjob?.update?.({ where: { id }, data: dto }) || { id, ...dto, updatedAt: new Date() };
  }

  async deleteExportJob(id: string): Promise<boolean> {
    await (db as any).exportjob?.delete?.({ where: { id } });
    return true;
  }

  async findManyCohortAnalysiss(filter: AnalyticsFilterOptions = {}): Promise<AnalyticsPaginationResult<any>> {
    const limit = filter.limit || 50;
    const offset = filter.offset || 0;
    const whereClause: any = {};
    if (filter.status) whereClause.status = filter.status;
    if (filter.search) {
      whereClause.OR = [
        { name: { contains: filter.search, mode: 'insensitive' } },
        { title: { contains: filter.search, mode: 'insensitive' } }
      ];
    }
    const items = await (db as any).cohortanalysis?.findMany?.({
      where: whereClause,
      take: limit,
      skip: offset,
      orderBy: { createdAt: filter.sortOrder || 'desc' }
    }) || [];
    const total = await (db as any).cohortanalysis?.count?.({ where: whereClause }) || items.length;
    return {
      data: items,
      total,
      page: Math.floor(offset / limit) + 1,
      pageSize: limit,
      totalPages: Math.ceil(total / limit)
    };
  }

  async findCohortAnalysisById(id: string): Promise<any | null> {
    return (db as any).cohortanalysis?.findUnique?.({ where: { id } }) || null;
  }

  async createCohortAnalysis(dto: any): Promise<any> {
    return (db as any).cohortanalysis?.create?.({ data: dto }) || { id: 'mock_' + Date.now(), ...dto, createdAt: new Date(), updatedAt: new Date() };
  }

  async updateCohortAnalysis(id: string, dto: any): Promise<any> {
    return (db as any).cohortanalysis?.update?.({ where: { id }, data: dto }) || { id, ...dto, updatedAt: new Date() };
  }

  async deleteCohortAnalysis(id: string): Promise<boolean> {
    await (db as any).cohortanalysis?.delete?.({ where: { id } });
    return true;
  }

  async findManyRevenueModels(filter: AnalyticsFilterOptions = {}): Promise<AnalyticsPaginationResult<any>> {
    const limit = filter.limit || 50;
    const offset = filter.offset || 0;
    const whereClause: any = {};
    if (filter.status) whereClause.status = filter.status;
    if (filter.search) {
      whereClause.OR = [
        { name: { contains: filter.search, mode: 'insensitive' } },
        { title: { contains: filter.search, mode: 'insensitive' } }
      ];
    }
    const items = await (db as any).revenuemodel?.findMany?.({
      where: whereClause,
      take: limit,
      skip: offset,
      orderBy: { createdAt: filter.sortOrder || 'desc' }
    }) || [];
    const total = await (db as any).revenuemodel?.count?.({ where: whereClause }) || items.length;
    return {
      data: items,
      total,
      page: Math.floor(offset / limit) + 1,
      pageSize: limit,
      totalPages: Math.ceil(total / limit)
    };
  }

  async findRevenueModelById(id: string): Promise<any | null> {
    return (db as any).revenuemodel?.findUnique?.({ where: { id } }) || null;
  }

  async createRevenueModel(dto: any): Promise<any> {
    return (db as any).revenuemodel?.create?.({ data: dto }) || { id: 'mock_' + Date.now(), ...dto, createdAt: new Date(), updatedAt: new Date() };
  }

  async updateRevenueModel(id: string, dto: any): Promise<any> {
    return (db as any).revenuemodel?.update?.({ where: { id }, data: dto }) || { id, ...dto, updatedAt: new Date() };
  }

  async deleteRevenueModel(id: string): Promise<boolean> {
    await (db as any).revenuemodel?.delete?.({ where: { id } });
    return true;
  }

  async findManyDataFeeds(filter: AnalyticsFilterOptions = {}): Promise<AnalyticsPaginationResult<any>> {
    const limit = filter.limit || 50;
    const offset = filter.offset || 0;
    const whereClause: any = {};
    if (filter.status) whereClause.status = filter.status;
    if (filter.search) {
      whereClause.OR = [
        { name: { contains: filter.search, mode: 'insensitive' } },
        { title: { contains: filter.search, mode: 'insensitive' } }
      ];
    }
    const items = await (db as any).datafeed?.findMany?.({
      where: whereClause,
      take: limit,
      skip: offset,
      orderBy: { createdAt: filter.sortOrder || 'desc' }
    }) || [];
    const total = await (db as any).datafeed?.count?.({ where: whereClause }) || items.length;
    return {
      data: items,
      total,
      page: Math.floor(offset / limit) + 1,
      pageSize: limit,
      totalPages: Math.ceil(total / limit)
    };
  }

  async findDataFeedById(id: string): Promise<any | null> {
    return (db as any).datafeed?.findUnique?.({ where: { id } }) || null;
  }

  async createDataFeed(dto: any): Promise<any> {
    return (db as any).datafeed?.create?.({ data: dto }) || { id: 'mock_' + Date.now(), ...dto, createdAt: new Date(), updatedAt: new Date() };
  }

  async updateDataFeed(id: string, dto: any): Promise<any> {
    return (db as any).datafeed?.update?.({ where: { id }, data: dto }) || { id, ...dto, updatedAt: new Date() };
  }

  async deleteDataFeed(id: string): Promise<boolean> {
    await (db as any).datafeed?.delete?.({ where: { id } });
    return true;
  }

  async findManyAlertThresholds(filter: AnalyticsFilterOptions = {}): Promise<AnalyticsPaginationResult<any>> {
    const limit = filter.limit || 50;
    const offset = filter.offset || 0;
    const whereClause: any = {};
    if (filter.status) whereClause.status = filter.status;
    if (filter.search) {
      whereClause.OR = [
        { name: { contains: filter.search, mode: 'insensitive' } },
        { title: { contains: filter.search, mode: 'insensitive' } }
      ];
    }
    const items = await (db as any).alertthreshold?.findMany?.({
      where: whereClause,
      take: limit,
      skip: offset,
      orderBy: { createdAt: filter.sortOrder || 'desc' }
    }) || [];
    const total = await (db as any).alertthreshold?.count?.({ where: whereClause }) || items.length;
    return {
      data: items,
      total,
      page: Math.floor(offset / limit) + 1,
      pageSize: limit,
      totalPages: Math.ceil(total / limit)
    };
  }

  async findAlertThresholdById(id: string): Promise<any | null> {
    return (db as any).alertthreshold?.findUnique?.({ where: { id } }) || null;
  }

  async createAlertThreshold(dto: any): Promise<any> {
    return (db as any).alertthreshold?.create?.({ data: dto }) || { id: 'mock_' + Date.now(), ...dto, createdAt: new Date(), updatedAt: new Date() };
  }

  async updateAlertThreshold(id: string, dto: any): Promise<any> {
    return (db as any).alertthreshold?.update?.({ where: { id }, data: dto }) || { id, ...dto, updatedAt: new Date() };
  }

  async deleteAlertThreshold(id: string): Promise<boolean> {
    await (db as any).alertthreshold?.delete?.({ where: { id } });
    return true;
  }

}
