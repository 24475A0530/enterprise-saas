// ==============================================================================
// ENTERPRISE DOMAIN DEFINITION: BPMN
// ==============================================================================

export interface BpmnFilterCriteria {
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

export interface BpmnPagedResponse<T> {
  items: T[];
  totalCount: number;
  currentPage: number;
  pageSize: number;
  hasMore: boolean;
  executionDurationMs?: number;
}

export interface ProcessDefinitionModel {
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

export interface CreateProcessDefinitionPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateProcessDefinitionPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface ProcessInstanceModel {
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

export interface CreateProcessInstancePayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateProcessInstancePayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UserTaskModel {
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

export interface CreateUserTaskPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateUserTaskPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface GatewayNodeModel {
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

export interface CreateGatewayNodePayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateGatewayNodePayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface SequenceFlowModel {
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

export interface CreateSequenceFlowPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateSequenceFlowPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface TimerEventModel {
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

export interface CreateTimerEventPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateTimerEventPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface BoundaryEventModel {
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

export interface CreateBoundaryEventPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateBoundaryEventPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface VariableStoreModel {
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

export interface CreateVariableStorePayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateVariableStorePayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface SubProcessModel {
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

export interface CreateSubProcessPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateSubProcessPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface ExecutionTraceModel {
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

export interface CreateExecutionTracePayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateExecutionTracePayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

