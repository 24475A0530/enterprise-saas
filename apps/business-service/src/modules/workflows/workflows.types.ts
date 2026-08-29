// ==============================================================================
// DOMAIN TYPES & DATA TRANSFER OBJECTS: WORKFLOWS
// ==============================================================================

export interface WorkflowsFilterOptions {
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

export interface WorkflowsPaginationResult<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface WorkflowEntity {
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

export interface CreateWorkflowDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateWorkflowDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface TriggerEntity {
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

export interface CreateTriggerDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateTriggerDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface ConditionEntity {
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

export interface CreateConditionDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateConditionDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface ActionEntity {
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

export interface CreateActionDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateActionDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface ExecutionEntity {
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

export interface CreateExecutionDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateExecutionDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface StepLogEntity {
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

export interface CreateStepLogDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateStepLogDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface RetryPolicyEntity {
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

export interface CreateRetryPolicyDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateRetryPolicyDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface WebhookSinkEntity {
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

export interface CreateWebhookSinkDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateWebhookSinkDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface ScheduledJobEntity {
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

export interface CreateScheduledJobDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateScheduledJobDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface EventFilterEntity {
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

export interface CreateEventFilterDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateEventFilterDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

