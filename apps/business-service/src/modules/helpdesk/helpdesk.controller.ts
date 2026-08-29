import { Request, Response } from 'express';
import { HelpdeskService } from './helpdesk.service';

const service = new HelpdeskService();

export async function handleAssignTicket(req: Request, res: Response) {
  try {
    const result = await service.assignTicket(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleEscalateSla(req: Request, res: Response) {
  try {
    const result = await service.escalateSla(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleReplyTicket(req: Request, res: Response) {
  try {
    const result = await service.replyTicket(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleCloseTicket(req: Request, res: Response) {
  try {
    const result = await service.closeTicket(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleCalculateCsat(req: Request, res: Response) {
  try {
    const result = await service.calculateCsat(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleMergeTickets(req: Request, res: Response) {
  try {
    const result = await service.mergeTickets(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleAutoTagTicketWithAi(req: Request, res: Response) {
  try {
    const result = await service.autoTagTicketWithAi(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handlePublishArticle(req: Request, res: Response) {
  try {
    const result = await service.publishArticle(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleTriggerSatisfactionEmail(req: Request, res: Response) {
  try {
    const result = await service.triggerSatisfactionEmail(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleExportTicketMetrics(req: Request, res: Response) {
  try {
    const result = await service.exportTicketMetrics(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listTickets(req: Request, res: Response) {
  try {
    const result = await service.getTicketList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getTicket(req: Request, res: Response) {
  try {
    const result = await service.getTicketDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createTicket(req: Request, res: Response) {
  try {
    const result = await service.createTicketRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateTicket(req: Request, res: Response) {
  try {
    const result = await service.updateTicketRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteTicket(req: Request, res: Response) {
  try {
    await service.deleteTicketRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listTicketMessages(req: Request, res: Response) {
  try {
    const result = await service.getTicketMessageList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getTicketMessage(req: Request, res: Response) {
  try {
    const result = await service.getTicketMessageDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createTicketMessage(req: Request, res: Response) {
  try {
    const result = await service.createTicketMessageRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateTicketMessage(req: Request, res: Response) {
  try {
    const result = await service.updateTicketMessageRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteTicketMessage(req: Request, res: Response) {
  try {
    await service.deleteTicketMessageRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listSlaPolicys(req: Request, res: Response) {
  try {
    const result = await service.getSlaPolicyList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getSlaPolicy(req: Request, res: Response) {
  try {
    const result = await service.getSlaPolicyDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createSlaPolicy(req: Request, res: Response) {
  try {
    const result = await service.createSlaPolicyRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateSlaPolicy(req: Request, res: Response) {
  try {
    const result = await service.updateSlaPolicyRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteSlaPolicy(req: Request, res: Response) {
  try {
    await service.deleteSlaPolicyRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listCannedResponses(req: Request, res: Response) {
  try {
    const result = await service.getCannedResponseList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getCannedResponse(req: Request, res: Response) {
  try {
    const result = await service.getCannedResponseDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createCannedResponse(req: Request, res: Response) {
  try {
    const result = await service.createCannedResponseRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateCannedResponse(req: Request, res: Response) {
  try {
    const result = await service.updateCannedResponseRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteCannedResponse(req: Request, res: Response) {
  try {
    await service.deleteCannedResponseRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listKnowledgeArticles(req: Request, res: Response) {
  try {
    const result = await service.getKnowledgeArticleList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getKnowledgeArticle(req: Request, res: Response) {
  try {
    const result = await service.getKnowledgeArticleDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createKnowledgeArticle(req: Request, res: Response) {
  try {
    const result = await service.createKnowledgeArticleRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateKnowledgeArticle(req: Request, res: Response) {
  try {
    const result = await service.updateKnowledgeArticleRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteKnowledgeArticle(req: Request, res: Response) {
  try {
    await service.deleteKnowledgeArticleRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listSatisfactionSurveys(req: Request, res: Response) {
  try {
    const result = await service.getSatisfactionSurveyList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getSatisfactionSurvey(req: Request, res: Response) {
  try {
    const result = await service.getSatisfactionSurveyDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createSatisfactionSurvey(req: Request, res: Response) {
  try {
    const result = await service.createSatisfactionSurveyRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateSatisfactionSurvey(req: Request, res: Response) {
  try {
    const result = await service.updateSatisfactionSurveyRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteSatisfactionSurvey(req: Request, res: Response) {
  try {
    await service.deleteSatisfactionSurveyRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listTicketCategorys(req: Request, res: Response) {
  try {
    const result = await service.getTicketCategoryList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getTicketCategory(req: Request, res: Response) {
  try {
    const result = await service.getTicketCategoryDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createTicketCategory(req: Request, res: Response) {
  try {
    const result = await service.createTicketCategoryRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateTicketCategory(req: Request, res: Response) {
  try {
    const result = await service.updateTicketCategoryRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteTicketCategory(req: Request, res: Response) {
  try {
    await service.deleteTicketCategoryRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listEscalationRules(req: Request, res: Response) {
  try {
    const result = await service.getEscalationRuleList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getEscalationRule(req: Request, res: Response) {
  try {
    const result = await service.getEscalationRuleDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createEscalationRule(req: Request, res: Response) {
  try {
    const result = await service.createEscalationRuleRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateEscalationRule(req: Request, res: Response) {
  try {
    const result = await service.updateEscalationRuleRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteEscalationRule(req: Request, res: Response) {
  try {
    await service.deleteEscalationRuleRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listCustomerPortalUsers(req: Request, res: Response) {
  try {
    const result = await service.getCustomerPortalUserList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getCustomerPortalUser(req: Request, res: Response) {
  try {
    const result = await service.getCustomerPortalUserDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createCustomerPortalUser(req: Request, res: Response) {
  try {
    const result = await service.createCustomerPortalUserRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateCustomerPortalUser(req: Request, res: Response) {
  try {
    const result = await service.updateCustomerPortalUserRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteCustomerPortalUser(req: Request, res: Response) {
  try {
    await service.deleteCustomerPortalUserRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listFeedbackEntrys(req: Request, res: Response) {
  try {
    const result = await service.getFeedbackEntryList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getFeedbackEntry(req: Request, res: Response) {
  try {
    const result = await service.getFeedbackEntryDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createFeedbackEntry(req: Request, res: Response) {
  try {
    const result = await service.createFeedbackEntryRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateFeedbackEntry(req: Request, res: Response) {
  try {
    const result = await service.updateFeedbackEntryRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteFeedbackEntry(req: Request, res: Response) {
  try {
    await service.deleteFeedbackEntryRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

