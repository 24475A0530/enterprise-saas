import { Request, Response } from 'express';
import { AtsService } from './ats.service';

const service = new AtsService();

export async function executePublishJobPosting(req: Request, res: Response) {
  try {
    const result = await service.publishJobPosting(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeParseResumeData(req: Request, res: Response) {
  try {
    const result = await service.parseResumeData(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeAdvanceCandidateStage(req: Request, res: Response) {
  try {
    const result = await service.advanceCandidateStage(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeScheduleInterview(req: Request, res: Response) {
  try {
    const result = await service.scheduleInterview(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeSubmitInterviewScore(req: Request, res: Response) {
  try {
    const result = await service.submitInterviewScore(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeGenerateOfferLetter(req: Request, res: Response) {
  try {
    const result = await service.generateOfferLetter(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeAcceptOffer(req: Request, res: Response) {
  try {
    const result = await service.acceptOffer(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeRejectCandidate(req: Request, res: Response) {
  try {
    const result = await service.rejectCandidate(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeTrackCandidateSources(req: Request, res: Response) {
  try {
    const result = await service.trackCandidateSources(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeExportHiringMetrics(req: Request, res: Response) {
  try {
    const result = await service.exportHiringMetrics(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllJobPostings(req: Request, res: Response) {
  try {
    const result = await service.fetchJobPostingList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleJobPosting(req: Request, res: Response) {
  try {
    const result = await service.fetchJobPostingById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postJobPosting(req: Request, res: Response) {
  try {
    const result = await service.saveJobPosting(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putJobPosting(req: Request, res: Response) {
  try {
    const result = await service.modifyJobPosting(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyJobPosting(req: Request, res: Response) {
  try {
    await service.purgeJobPosting(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllCandidates(req: Request, res: Response) {
  try {
    const result = await service.fetchCandidateList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleCandidate(req: Request, res: Response) {
  try {
    const result = await service.fetchCandidateById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postCandidate(req: Request, res: Response) {
  try {
    const result = await service.saveCandidate(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putCandidate(req: Request, res: Response) {
  try {
    const result = await service.modifyCandidate(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyCandidate(req: Request, res: Response) {
  try {
    await service.purgeCandidate(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllApplications(req: Request, res: Response) {
  try {
    const result = await service.fetchApplicationList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleApplication(req: Request, res: Response) {
  try {
    const result = await service.fetchApplicationById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postApplication(req: Request, res: Response) {
  try {
    const result = await service.saveApplication(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putApplication(req: Request, res: Response) {
  try {
    const result = await service.modifyApplication(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyApplication(req: Request, res: Response) {
  try {
    await service.purgeApplication(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllInterviewSchedules(req: Request, res: Response) {
  try {
    const result = await service.fetchInterviewScheduleList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleInterviewSchedule(req: Request, res: Response) {
  try {
    const result = await service.fetchInterviewScheduleById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postInterviewSchedule(req: Request, res: Response) {
  try {
    const result = await service.saveInterviewSchedule(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putInterviewSchedule(req: Request, res: Response) {
  try {
    const result = await service.modifyInterviewSchedule(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyInterviewSchedule(req: Request, res: Response) {
  try {
    await service.purgeInterviewSchedule(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllInterviewFeedbacks(req: Request, res: Response) {
  try {
    const result = await service.fetchInterviewFeedbackList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleInterviewFeedback(req: Request, res: Response) {
  try {
    const result = await service.fetchInterviewFeedbackById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postInterviewFeedback(req: Request, res: Response) {
  try {
    const result = await service.saveInterviewFeedback(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putInterviewFeedback(req: Request, res: Response) {
  try {
    const result = await service.modifyInterviewFeedback(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyInterviewFeedback(req: Request, res: Response) {
  try {
    await service.purgeInterviewFeedback(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllOfferLetters(req: Request, res: Response) {
  try {
    const result = await service.fetchOfferLetterList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleOfferLetter(req: Request, res: Response) {
  try {
    const result = await service.fetchOfferLetterById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postOfferLetter(req: Request, res: Response) {
  try {
    const result = await service.saveOfferLetter(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putOfferLetter(req: Request, res: Response) {
  try {
    const result = await service.modifyOfferLetter(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyOfferLetter(req: Request, res: Response) {
  try {
    await service.purgeOfferLetter(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllRecruiterPipelines(req: Request, res: Response) {
  try {
    const result = await service.fetchRecruiterPipelineList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleRecruiterPipeline(req: Request, res: Response) {
  try {
    const result = await service.fetchRecruiterPipelineById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postRecruiterPipeline(req: Request, res: Response) {
  try {
    const result = await service.saveRecruiterPipeline(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putRecruiterPipeline(req: Request, res: Response) {
  try {
    const result = await service.modifyRecruiterPipeline(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyRecruiterPipeline(req: Request, res: Response) {
  try {
    await service.purgeRecruiterPipeline(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllResumeCorpuss(req: Request, res: Response) {
  try {
    const result = await service.fetchResumeCorpusList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleResumeCorpus(req: Request, res: Response) {
  try {
    const result = await service.fetchResumeCorpusById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postResumeCorpus(req: Request, res: Response) {
  try {
    const result = await service.saveResumeCorpus(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putResumeCorpus(req: Request, res: Response) {
  try {
    const result = await service.modifyResumeCorpus(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyResumeCorpus(req: Request, res: Response) {
  try {
    await service.purgeResumeCorpus(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllSkillTags(req: Request, res: Response) {
  try {
    const result = await service.fetchSkillTagList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleSkillTag(req: Request, res: Response) {
  try {
    const result = await service.fetchSkillTagById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postSkillTag(req: Request, res: Response) {
  try {
    const result = await service.saveSkillTag(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putSkillTag(req: Request, res: Response) {
  try {
    const result = await service.modifySkillTag(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroySkillTag(req: Request, res: Response) {
  try {
    await service.purgeSkillTag(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllReferralEntrys(req: Request, res: Response) {
  try {
    const result = await service.fetchReferralEntryList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleReferralEntry(req: Request, res: Response) {
  try {
    const result = await service.fetchReferralEntryById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postReferralEntry(req: Request, res: Response) {
  try {
    const result = await service.saveReferralEntry(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putReferralEntry(req: Request, res: Response) {
  try {
    const result = await service.modifyReferralEntry(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyReferralEntry(req: Request, res: Response) {
  try {
    await service.purgeReferralEntry(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

