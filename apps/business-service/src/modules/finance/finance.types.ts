// ==============================================================================
// ENTERPRISE DOMAIN DEFINITION: FINANCE
// ==============================================================================

export interface FinanceFilterCriteria {
  query?: string;
  tenantId?: string;
  fromDate?: Date;
  toDate?: Date;
  status?: string;
  limit?: number;
  offset?: number;
  orderColumn?: string;
  orderDirection?: 'asc' | 'desc';
  tags?: string[];
  metadataFilter?: Record<string, any>;
}

export interface FinancePagedResponse<T> {
  items: T[];
  totalCount: number;
  currentPage: number;
  pageSize: number;
  hasMore: boolean;
  executionDurationMs?: number;
}

export interface GeneralLedgerModel {
  id: string;
  tenantId: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
  version: number;
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  auditMetadata?: {
    createdById?: string;
    updatedById?: string;
    ipAddress?: string;
  };
  [key: string]: any;
}

export interface CreateGeneralLedgerPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateGeneralLedgerPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface JournalEntryModel {
  id: string;
  tenantId: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
  version: number;
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  auditMetadata?: {
    createdById?: string;
    updatedById?: string;
    ipAddress?: string;
  };
  [key: string]: any;
}

export interface CreateJournalEntryPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateJournalEntryPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface AccountChartModel {
  id: string;
  tenantId: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
  version: number;
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  auditMetadata?: {
    createdById?: string;
    updatedById?: string;
    ipAddress?: string;
  };
  [key: string]: any;
}

export interface CreateAccountChartPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateAccountChartPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface FiscalYearModel {
  id: string;
  tenantId: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
  version: number;
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  auditMetadata?: {
    createdById?: string;
    updatedById?: string;
    ipAddress?: string;
  };
  [key: string]: any;
}

export interface CreateFiscalYearPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateFiscalYearPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface TaxJurisdictionModel {
  id: string;
  tenantId: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
  version: number;
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  auditMetadata?: {
    createdById?: string;
    updatedById?: string;
    ipAddress?: string;
  };
  [key: string]: any;
}

export interface CreateTaxJurisdictionPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateTaxJurisdictionPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface BalanceSheetModel {
  id: string;
  tenantId: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
  version: number;
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  auditMetadata?: {
    createdById?: string;
    updatedById?: string;
    ipAddress?: string;
  };
  [key: string]: any;
}

export interface CreateBalanceSheetPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateBalanceSheetPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface CashFlowStatementModel {
  id: string;
  tenantId: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
  version: number;
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  auditMetadata?: {
    createdById?: string;
    updatedById?: string;
    ipAddress?: string;
  };
  [key: string]: any;
}

export interface CreateCashFlowStatementPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateCashFlowStatementPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface ReconciliationJobModel {
  id: string;
  tenantId: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
  version: number;
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  auditMetadata?: {
    createdById?: string;
    updatedById?: string;
    ipAddress?: string;
  };
  [key: string]: any;
}

export interface CreateReconciliationJobPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateReconciliationJobPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface CurrencyRateModel {
  id: string;
  tenantId: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
  version: number;
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  auditMetadata?: {
    createdById?: string;
    updatedById?: string;
    ipAddress?: string;
  };
  [key: string]: any;
}

export interface CreateCurrencyRatePayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateCurrencyRatePayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface BankFeedModel {
  id: string;
  tenantId: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
  version: number;
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  auditMetadata?: {
    createdById?: string;
    updatedById?: string;
    ipAddress?: string;
  };
  [key: string]: any;
}

export interface CreateBankFeedPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateBankFeedPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

