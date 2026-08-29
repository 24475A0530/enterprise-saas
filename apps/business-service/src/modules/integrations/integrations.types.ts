// ==============================================================================
// DOMAIN TYPES & DATA TRANSFER OBJECTS: INTEGRATIONS
// ==============================================================================

export interface IntegrationsFilterOptions {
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

export interface IntegrationsPaginationResult<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ConnectionEntity {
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

export interface CreateConnectionDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateConnectionDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface WebhookEndpointEntity {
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

export interface CreateWebhookEndpointDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateWebhookEndpointDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface ApiKeyEntity {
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

export interface CreateApiKeyDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateApiKeyDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface EventSubscriptionEntity {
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

export interface CreateEventSubscriptionDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateEventSubscriptionDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface OAuthTokenEntity {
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

export interface CreateOAuthTokenDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateOAuthTokenDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface SyncJobEntity {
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

export interface CreateSyncJobDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateSyncJobDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface DataMappingEntity {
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

export interface CreateDataMappingDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateDataMappingDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface ApiRateQuotaEntity {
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

export interface CreateApiRateQuotaDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateApiRateQuotaDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface ExternalCredentialEntity {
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

export interface CreateExternalCredentialDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateExternalCredentialDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface PartnerAppEntity {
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

export interface CreatePartnerAppDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdatePartnerAppDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

