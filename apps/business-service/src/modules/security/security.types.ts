// ==============================================================================
// ENTERPRISE DOMAIN DEFINITION: SECURITY
// ==============================================================================

export interface SecurityFilterCriteria {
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

export interface SecurityPagedResponse<T> {
  items: T[];
  totalCount: number;
  currentPage: number;
  pageSize: number;
  hasMore: boolean;
  executionDurationMs?: number;
}

export interface SecurityIncidentModel {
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

export interface CreateSecurityIncidentPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateSecurityIncidentPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface ThreatAlertModel {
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

export interface CreateThreatAlertPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateThreatAlertPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface VulnerabilityScanModel {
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

export interface CreateVulnerabilityScanPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateVulnerabilityScanPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface FirewallRuleModel {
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

export interface CreateFirewallRulePayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateFirewallRulePayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface IpAccessListModel {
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

export interface CreateIpAccessListPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateIpAccessListPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface ApiKeyRotationModel {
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

export interface CreateApiKeyRotationPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateApiKeyRotationPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface MfaEnforcementModel {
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

export interface CreateMfaEnforcementPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateMfaEnforcementPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface CertificateStoreModel {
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

export interface CreateCertificateStorePayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateCertificateStorePayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface SessionTraceModel {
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

export interface CreateSessionTracePayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateSessionTracePayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface AnomalyEventModel {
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

export interface CreateAnomalyEventPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateAnomalyEventPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

