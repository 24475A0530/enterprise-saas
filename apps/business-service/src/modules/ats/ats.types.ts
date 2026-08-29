// ==============================================================================
// ENTERPRISE DOMAIN DEFINITION: ATS
// ==============================================================================

export interface AtsFilterCriteria {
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

export interface AtsPagedResponse<T> {
  items: T[];
  totalCount: number;
  currentPage: number;
  pageSize: number;
  hasMore: boolean;
  executionDurationMs?: number;
}

export interface JobPostingModel {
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

export interface CreateJobPostingPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateJobPostingPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface CandidateModel {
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

export interface CreateCandidatePayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateCandidatePayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface ApplicationModel {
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

export interface CreateApplicationPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateApplicationPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface InterviewScheduleModel {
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

export interface CreateInterviewSchedulePayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateInterviewSchedulePayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface InterviewFeedbackModel {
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

export interface CreateInterviewFeedbackPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateInterviewFeedbackPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface OfferLetterModel {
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

export interface CreateOfferLetterPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateOfferLetterPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface RecruiterPipelineModel {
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

export interface CreateRecruiterPipelinePayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateRecruiterPipelinePayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface ResumeCorpusModel {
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

export interface CreateResumeCorpusPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateResumeCorpusPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface SkillTagModel {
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

export interface CreateSkillTagPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateSkillTagPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface ReferralEntryModel {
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

export interface CreateReferralEntryPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateReferralEntryPayload {
  name?: string;
  code?: string;
  status?: string;
  description?: string;
  attributes?: Record<string, any>;
  [key: string]: any;
}

