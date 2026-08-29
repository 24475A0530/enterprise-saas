import { AtsService } from '../apps/business-service/src/modules/ats/ats.service';

describe('Enterprise Suite: Ats', () => {
  let s: AtsService;

  beforeEach(() => {
    s = new AtsService();
  });

  it('should test publishJobPosting', async () => {
    const res = await s.publishJobPosting({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test parseResumeData', async () => {
    const res = await s.parseResumeData({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test advanceCandidateStage', async () => {
    const res = await s.advanceCandidateStage({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test scheduleInterview', async () => {
    const res = await s.scheduleInterview({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test submitInterviewScore', async () => {
    const res = await s.submitInterviewScore({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test generateOfferLetter', async () => {
    const res = await s.generateOfferLetter({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test acceptOffer', async () => {
    const res = await s.acceptOffer({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test rejectCandidate', async () => {
    const res = await s.rejectCandidate({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test trackCandidateSources', async () => {
    const res = await s.trackCandidateSources({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test exportHiringMetrics', async () => {
    const res = await s.exportHiringMetrics({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should list JobPosting', async () => {
    const res = await s.fetchJobPostingList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list Candidate', async () => {
    const res = await s.fetchCandidateList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list Application', async () => {
    const res = await s.fetchApplicationList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list InterviewSchedule', async () => {
    const res = await s.fetchInterviewScheduleList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list InterviewFeedback', async () => {
    const res = await s.fetchInterviewFeedbackList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list OfferLetter', async () => {
    const res = await s.fetchOfferLetterList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list RecruiterPipeline', async () => {
    const res = await s.fetchRecruiterPipelineList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list ResumeCorpus', async () => {
    const res = await s.fetchResumeCorpusList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list SkillTag', async () => {
    const res = await s.fetchSkillTagList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list ReferralEntry', async () => {
    const res = await s.fetchReferralEntryList();
    expect(Array.isArray(res.items)).toBe(true);
  });

});
