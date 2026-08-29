// ==============================================================================
// DOMAIN TYPES & DATA TRANSFER OBJECTS: ANALYTICS
// ==============================================================================

export interface AnalyticsFilterOptions {
  search?: string;
  tenantId?: string;
  startDate?: Date;
  endDate?: Date;
  status?: string;
  limit?: number;
  offset?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface AnalyticsPaginationResult<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface DashboardEntity {
  id: string;
  tenantId: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface CreateDashboardDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateDashboardDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface WidgetEntity {
  id: string;
  tenantId: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface CreateWidgetDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateWidgetDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface MetricDefinitionEntity {
  id: string;
  tenantId: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface CreateMetricDefinitionDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateMetricDefinitionDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface QueryTemplateEntity {
  id: string;
  tenantId: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface CreateQueryTemplateDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateQueryTemplateDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface SavedReportEntity {
  id: string;
  tenantId: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface CreateSavedReportDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateSavedReportDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface ExportJobEntity {
  id: string;
  tenantId: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface CreateExportJobDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateExportJobDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface CohortAnalysisEntity {
  id: string;
  tenantId: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface CreateCohortAnalysisDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateCohortAnalysisDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface RevenueModelEntity {
  id: string;
  tenantId: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface CreateRevenueModelDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateRevenueModelDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface DataFeedEntity {
  id: string;
  tenantId: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface CreateDataFeedDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateDataFeedDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface AlertThresholdEntity {
  id: string;
  tenantId: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface CreateAlertThresholdDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateAlertThresholdDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

