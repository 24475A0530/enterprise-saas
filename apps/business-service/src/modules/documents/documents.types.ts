// ==============================================================================
// ENTERPRISE DOMAIN DEFINITION: DOCUMENTS
// ==============================================================================

export interface DocumentsFilterCriteria {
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

export interface DocumentsPagedResponse<T> {
  items: T[];
  totalCount: number;
  currentPage: number;
  pageSize: number;
  hasMore: boolean;
  executionDurationMs?: number;
}

export interface DocumentModel {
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

export interface CreateDocumentPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateDocumentPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface FolderModel {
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

export interface CreateFolderPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateFolderPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface DocumentVersionModel {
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

export interface CreateDocumentVersionPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateDocumentVersionPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface DigitalSignatureModel {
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

export interface CreateDigitalSignaturePayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateDigitalSignaturePayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface SignatureRecipientModel {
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

export interface CreateSignatureRecipientPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateSignatureRecipientPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface DocumentTagModel {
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

export interface CreateDocumentTagPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateDocumentTagPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface AccessPermissionModel {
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

export interface CreateAccessPermissionPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateAccessPermissionPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface WatermarkPolicyModel {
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

export interface CreateWatermarkPolicyPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateWatermarkPolicyPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface OcrExtractionModel {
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

export interface CreateOcrExtractionPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateOcrExtractionPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface DocumentAuditModel {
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

export interface CreateDocumentAuditPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateDocumentAuditPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

