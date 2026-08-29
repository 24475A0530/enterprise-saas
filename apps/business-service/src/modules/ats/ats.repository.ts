import { db } from '@enterprise/database';
import { AtsFilterCriteria, AtsPagedResponse } from './ats.types';
import { logger } from '@enterprise/logger-telemetry';

export class AtsRepository {
  async queryJobPostingRecords(filter: AtsFilterCriteria = {}): Promise<AtsPagedResponse<any>> {
    const take = Math.min(filter.limit || 50, 200);
    const skip = filter.offset || 0;
    const where: any = {};
    if (filter.status) where.status = filter.status;
    if (filter.query) {
      where.OR = [
        { name: { contains: filter.query, mode: 'insensitive' } },
        { code: { contains: filter.query, mode: 'insensitive' } }
      ];
    }
    const start = performance.now();
    const items = await (db as any).jobposting?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).jobposting?.count?.({ where }) || items.length;
    const duration = performance.now() - start;
    return {
      items,
      totalCount,
      currentPage: Math.floor(skip / take) + 1,
      pageSize: take,
      hasMore: skip + items.length < totalCount,
      executionDurationMs: Number(duration.toFixed(2))
    };
  }

  async getJobPostingById(id: string): Promise<any | null> {
    return (db as any).jobposting?.findUnique?.({ where: { id } }) || null;
  }

  async insertJobPosting(data: any): Promise<any> {
    return (db as any).jobposting?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateJobPosting(id: string, data: any): Promise<any> {
    return (db as any).jobposting?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeJobPosting(id: string): Promise<boolean> {
    await (db as any).jobposting?.delete?.({ where: { id } });
    return true;
  }

  async queryCandidateRecords(filter: AtsFilterCriteria = {}): Promise<AtsPagedResponse<any>> {
    const take = Math.min(filter.limit || 50, 200);
    const skip = filter.offset || 0;
    const where: any = {};
    if (filter.status) where.status = filter.status;
    if (filter.query) {
      where.OR = [
        { name: { contains: filter.query, mode: 'insensitive' } },
        { code: { contains: filter.query, mode: 'insensitive' } }
      ];
    }
    const start = performance.now();
    const items = await (db as any).candidate?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).candidate?.count?.({ where }) || items.length;
    const duration = performance.now() - start;
    return {
      items,
      totalCount,
      currentPage: Math.floor(skip / take) + 1,
      pageSize: take,
      hasMore: skip + items.length < totalCount,
      executionDurationMs: Number(duration.toFixed(2))
    };
  }

  async getCandidateById(id: string): Promise<any | null> {
    return (db as any).candidate?.findUnique?.({ where: { id } }) || null;
  }

  async insertCandidate(data: any): Promise<any> {
    return (db as any).candidate?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateCandidate(id: string, data: any): Promise<any> {
    return (db as any).candidate?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeCandidate(id: string): Promise<boolean> {
    await (db as any).candidate?.delete?.({ where: { id } });
    return true;
  }

  async queryApplicationRecords(filter: AtsFilterCriteria = {}): Promise<AtsPagedResponse<any>> {
    const take = Math.min(filter.limit || 50, 200);
    const skip = filter.offset || 0;
    const where: any = {};
    if (filter.status) where.status = filter.status;
    if (filter.query) {
      where.OR = [
        { name: { contains: filter.query, mode: 'insensitive' } },
        { code: { contains: filter.query, mode: 'insensitive' } }
      ];
    }
    const start = performance.now();
    const items = await (db as any).application?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).application?.count?.({ where }) || items.length;
    const duration = performance.now() - start;
    return {
      items,
      totalCount,
      currentPage: Math.floor(skip / take) + 1,
      pageSize: take,
      hasMore: skip + items.length < totalCount,
      executionDurationMs: Number(duration.toFixed(2))
    };
  }

  async getApplicationById(id: string): Promise<any | null> {
    return (db as any).application?.findUnique?.({ where: { id } }) || null;
  }

  async insertApplication(data: any): Promise<any> {
    return (db as any).application?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateApplication(id: string, data: any): Promise<any> {
    return (db as any).application?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeApplication(id: string): Promise<boolean> {
    await (db as any).application?.delete?.({ where: { id } });
    return true;
  }

  async queryInterviewScheduleRecords(filter: AtsFilterCriteria = {}): Promise<AtsPagedResponse<any>> {
    const take = Math.min(filter.limit || 50, 200);
    const skip = filter.offset || 0;
    const where: any = {};
    if (filter.status) where.status = filter.status;
    if (filter.query) {
      where.OR = [
        { name: { contains: filter.query, mode: 'insensitive' } },
        { code: { contains: filter.query, mode: 'insensitive' } }
      ];
    }
    const start = performance.now();
    const items = await (db as any).interviewschedule?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).interviewschedule?.count?.({ where }) || items.length;
    const duration = performance.now() - start;
    return {
      items,
      totalCount,
      currentPage: Math.floor(skip / take) + 1,
      pageSize: take,
      hasMore: skip + items.length < totalCount,
      executionDurationMs: Number(duration.toFixed(2))
    };
  }

  async getInterviewScheduleById(id: string): Promise<any | null> {
    return (db as any).interviewschedule?.findUnique?.({ where: { id } }) || null;
  }

  async insertInterviewSchedule(data: any): Promise<any> {
    return (db as any).interviewschedule?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateInterviewSchedule(id: string, data: any): Promise<any> {
    return (db as any).interviewschedule?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeInterviewSchedule(id: string): Promise<boolean> {
    await (db as any).interviewschedule?.delete?.({ where: { id } });
    return true;
  }

  async queryInterviewFeedbackRecords(filter: AtsFilterCriteria = {}): Promise<AtsPagedResponse<any>> {
    const take = Math.min(filter.limit || 50, 200);
    const skip = filter.offset || 0;
    const where: any = {};
    if (filter.status) where.status = filter.status;
    if (filter.query) {
      where.OR = [
        { name: { contains: filter.query, mode: 'insensitive' } },
        { code: { contains: filter.query, mode: 'insensitive' } }
      ];
    }
    const start = performance.now();
    const items = await (db as any).interviewfeedback?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).interviewfeedback?.count?.({ where }) || items.length;
    const duration = performance.now() - start;
    return {
      items,
      totalCount,
      currentPage: Math.floor(skip / take) + 1,
      pageSize: take,
      hasMore: skip + items.length < totalCount,
      executionDurationMs: Number(duration.toFixed(2))
    };
  }

  async getInterviewFeedbackById(id: string): Promise<any | null> {
    return (db as any).interviewfeedback?.findUnique?.({ where: { id } }) || null;
  }

  async insertInterviewFeedback(data: any): Promise<any> {
    return (db as any).interviewfeedback?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateInterviewFeedback(id: string, data: any): Promise<any> {
    return (db as any).interviewfeedback?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeInterviewFeedback(id: string): Promise<boolean> {
    await (db as any).interviewfeedback?.delete?.({ where: { id } });
    return true;
  }

  async queryOfferLetterRecords(filter: AtsFilterCriteria = {}): Promise<AtsPagedResponse<any>> {
    const take = Math.min(filter.limit || 50, 200);
    const skip = filter.offset || 0;
    const where: any = {};
    if (filter.status) where.status = filter.status;
    if (filter.query) {
      where.OR = [
        { name: { contains: filter.query, mode: 'insensitive' } },
        { code: { contains: filter.query, mode: 'insensitive' } }
      ];
    }
    const start = performance.now();
    const items = await (db as any).offerletter?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).offerletter?.count?.({ where }) || items.length;
    const duration = performance.now() - start;
    return {
      items,
      totalCount,
      currentPage: Math.floor(skip / take) + 1,
      pageSize: take,
      hasMore: skip + items.length < totalCount,
      executionDurationMs: Number(duration.toFixed(2))
    };
  }

  async getOfferLetterById(id: string): Promise<any | null> {
    return (db as any).offerletter?.findUnique?.({ where: { id } }) || null;
  }

  async insertOfferLetter(data: any): Promise<any> {
    return (db as any).offerletter?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateOfferLetter(id: string, data: any): Promise<any> {
    return (db as any).offerletter?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeOfferLetter(id: string): Promise<boolean> {
    await (db as any).offerletter?.delete?.({ where: { id } });
    return true;
  }

  async queryRecruiterPipelineRecords(filter: AtsFilterCriteria = {}): Promise<AtsPagedResponse<any>> {
    const take = Math.min(filter.limit || 50, 200);
    const skip = filter.offset || 0;
    const where: any = {};
    if (filter.status) where.status = filter.status;
    if (filter.query) {
      where.OR = [
        { name: { contains: filter.query, mode: 'insensitive' } },
        { code: { contains: filter.query, mode: 'insensitive' } }
      ];
    }
    const start = performance.now();
    const items = await (db as any).recruiterpipeline?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).recruiterpipeline?.count?.({ where }) || items.length;
    const duration = performance.now() - start;
    return {
      items,
      totalCount,
      currentPage: Math.floor(skip / take) + 1,
      pageSize: take,
      hasMore: skip + items.length < totalCount,
      executionDurationMs: Number(duration.toFixed(2))
    };
  }

  async getRecruiterPipelineById(id: string): Promise<any | null> {
    return (db as any).recruiterpipeline?.findUnique?.({ where: { id } }) || null;
  }

  async insertRecruiterPipeline(data: any): Promise<any> {
    return (db as any).recruiterpipeline?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateRecruiterPipeline(id: string, data: any): Promise<any> {
    return (db as any).recruiterpipeline?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeRecruiterPipeline(id: string): Promise<boolean> {
    await (db as any).recruiterpipeline?.delete?.({ where: { id } });
    return true;
  }

  async queryResumeCorpusRecords(filter: AtsFilterCriteria = {}): Promise<AtsPagedResponse<any>> {
    const take = Math.min(filter.limit || 50, 200);
    const skip = filter.offset || 0;
    const where: any = {};
    if (filter.status) where.status = filter.status;
    if (filter.query) {
      where.OR = [
        { name: { contains: filter.query, mode: 'insensitive' } },
        { code: { contains: filter.query, mode: 'insensitive' } }
      ];
    }
    const start = performance.now();
    const items = await (db as any).resumecorpus?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).resumecorpus?.count?.({ where }) || items.length;
    const duration = performance.now() - start;
    return {
      items,
      totalCount,
      currentPage: Math.floor(skip / take) + 1,
      pageSize: take,
      hasMore: skip + items.length < totalCount,
      executionDurationMs: Number(duration.toFixed(2))
    };
  }

  async getResumeCorpusById(id: string): Promise<any | null> {
    return (db as any).resumecorpus?.findUnique?.({ where: { id } }) || null;
  }

  async insertResumeCorpus(data: any): Promise<any> {
    return (db as any).resumecorpus?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateResumeCorpus(id: string, data: any): Promise<any> {
    return (db as any).resumecorpus?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeResumeCorpus(id: string): Promise<boolean> {
    await (db as any).resumecorpus?.delete?.({ where: { id } });
    return true;
  }

  async querySkillTagRecords(filter: AtsFilterCriteria = {}): Promise<AtsPagedResponse<any>> {
    const take = Math.min(filter.limit || 50, 200);
    const skip = filter.offset || 0;
    const where: any = {};
    if (filter.status) where.status = filter.status;
    if (filter.query) {
      where.OR = [
        { name: { contains: filter.query, mode: 'insensitive' } },
        { code: { contains: filter.query, mode: 'insensitive' } }
      ];
    }
    const start = performance.now();
    const items = await (db as any).skilltag?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).skilltag?.count?.({ where }) || items.length;
    const duration = performance.now() - start;
    return {
      items,
      totalCount,
      currentPage: Math.floor(skip / take) + 1,
      pageSize: take,
      hasMore: skip + items.length < totalCount,
      executionDurationMs: Number(duration.toFixed(2))
    };
  }

  async getSkillTagById(id: string): Promise<any | null> {
    return (db as any).skilltag?.findUnique?.({ where: { id } }) || null;
  }

  async insertSkillTag(data: any): Promise<any> {
    return (db as any).skilltag?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateSkillTag(id: string, data: any): Promise<any> {
    return (db as any).skilltag?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeSkillTag(id: string): Promise<boolean> {
    await (db as any).skilltag?.delete?.({ where: { id } });
    return true;
  }

  async queryReferralEntryRecords(filter: AtsFilterCriteria = {}): Promise<AtsPagedResponse<any>> {
    const take = Math.min(filter.limit || 50, 200);
    const skip = filter.offset || 0;
    const where: any = {};
    if (filter.status) where.status = filter.status;
    if (filter.query) {
      where.OR = [
        { name: { contains: filter.query, mode: 'insensitive' } },
        { code: { contains: filter.query, mode: 'insensitive' } }
      ];
    }
    const start = performance.now();
    const items = await (db as any).referralentry?.findMany?.({
      where,
      take,
      skip,
      orderBy: { createdAt: filter.orderDirection || 'desc' }
    }) || [];
    const totalCount = await (db as any).referralentry?.count?.({ where }) || items.length;
    const duration = performance.now() - start;
    return {
      items,
      totalCount,
      currentPage: Math.floor(skip / take) + 1,
      pageSize: take,
      hasMore: skip + items.length < totalCount,
      executionDurationMs: Number(duration.toFixed(2))
    };
  }

  async getReferralEntryById(id: string): Promise<any | null> {
    return (db as any).referralentry?.findUnique?.({ where: { id } }) || null;
  }

  async insertReferralEntry(data: any): Promise<any> {
    return (db as any).referralentry?.create?.({ data }) || {
      id: 'entity_' + Math.random().toString(36).substring(7),
      version: 1,
      ...data,
      createdAt: new Date(),
      updatedAt: new Date()
    };
  }

  async updateReferralEntry(id: string, data: any): Promise<any> {
    return (db as any).referralentry?.update?.({ where: { id }, data }) || {
      id,
      ...data,
      updatedAt: new Date()
    };
  }

  async removeReferralEntry(id: string): Promise<boolean> {
    await (db as any).referralentry?.delete?.({ where: { id } });
    return true;
  }

}
