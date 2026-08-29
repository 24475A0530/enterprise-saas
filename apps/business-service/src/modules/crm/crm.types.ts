// ==============================================================================
// DOMAIN TYPES & DATA TRANSFER OBJECTS: CRM
// ==============================================================================

export interface CrmFilterOptions {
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

export interface CrmPaginationResult<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface LeadEntity {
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

export interface CreateLeadDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateLeadDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface ContactEntity {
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

export interface CreateContactDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateContactDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface CompanyEntity {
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

export interface CreateCompanyDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateCompanyDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface DealEntity {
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

export interface CreateDealDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateDealDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface PipelineEntity {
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

export interface CreatePipelineDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdatePipelineDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface ActivityEntity {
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

export interface CreateActivityDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateActivityDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface StageEntity {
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

export interface CreateStageDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateStageDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface OpportunityEntity {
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

export interface CreateOpportunityDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateOpportunityDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface QuoteEntity {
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

export interface CreateQuoteDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateQuoteDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface CustomerAccountEntity {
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

export interface CreateCustomerAccountDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateCustomerAccountDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

