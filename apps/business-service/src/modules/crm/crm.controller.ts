import { Request, Response } from 'express';
import { CrmService } from './crm.service';

const service = new CrmService();

export async function handleQualifyLead(req: Request, res: Response) {
  try {
    const result = await service.qualifyLead(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleConvertLead(req: Request, res: Response) {
  try {
    const result = await service.convertLead(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleAdvanceDealStage(req: Request, res: Response) {
  try {
    const result = await service.advanceDealStage(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleCalculateWinRate(req: Request, res: Response) {
  try {
    const result = await service.calculateWinRate(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleGenerateForecast(req: Request, res: Response) {
  try {
    const result = await service.generateForecast(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleLogCustomerTouchpoint(req: Request, res: Response) {
  try {
    const result = await service.logCustomerTouchpoint(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleScoreLeadQuality(req: Request, res: Response) {
  try {
    const result = await service.scoreLeadQuality(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleAssignRoundRobin(req: Request, res: Response) {
  try {
    const result = await service.assignRoundRobin(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleSyncMarketingActivity(req: Request, res: Response) {
  try {
    const result = await service.syncMarketingActivity(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleExportCrmCsv(req: Request, res: Response) {
  try {
    const result = await service.exportCrmCsv(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listLeads(req: Request, res: Response) {
  try {
    const result = await service.getLeadList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getLead(req: Request, res: Response) {
  try {
    const result = await service.getLeadDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createLead(req: Request, res: Response) {
  try {
    const result = await service.createLeadRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateLead(req: Request, res: Response) {
  try {
    const result = await service.updateLeadRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteLead(req: Request, res: Response) {
  try {
    await service.deleteLeadRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listContacts(req: Request, res: Response) {
  try {
    const result = await service.getContactList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getContact(req: Request, res: Response) {
  try {
    const result = await service.getContactDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createContact(req: Request, res: Response) {
  try {
    const result = await service.createContactRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateContact(req: Request, res: Response) {
  try {
    const result = await service.updateContactRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteContact(req: Request, res: Response) {
  try {
    await service.deleteContactRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listCompanys(req: Request, res: Response) {
  try {
    const result = await service.getCompanyList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getCompany(req: Request, res: Response) {
  try {
    const result = await service.getCompanyDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createCompany(req: Request, res: Response) {
  try {
    const result = await service.createCompanyRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateCompany(req: Request, res: Response) {
  try {
    const result = await service.updateCompanyRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteCompany(req: Request, res: Response) {
  try {
    await service.deleteCompanyRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listDeals(req: Request, res: Response) {
  try {
    const result = await service.getDealList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getDeal(req: Request, res: Response) {
  try {
    const result = await service.getDealDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createDeal(req: Request, res: Response) {
  try {
    const result = await service.createDealRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateDeal(req: Request, res: Response) {
  try {
    const result = await service.updateDealRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteDeal(req: Request, res: Response) {
  try {
    await service.deleteDealRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listPipelines(req: Request, res: Response) {
  try {
    const result = await service.getPipelineList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getPipeline(req: Request, res: Response) {
  try {
    const result = await service.getPipelineDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createPipeline(req: Request, res: Response) {
  try {
    const result = await service.createPipelineRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updatePipeline(req: Request, res: Response) {
  try {
    const result = await service.updatePipelineRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deletePipeline(req: Request, res: Response) {
  try {
    await service.deletePipelineRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listActivitys(req: Request, res: Response) {
  try {
    const result = await service.getActivityList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getActivity(req: Request, res: Response) {
  try {
    const result = await service.getActivityDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createActivity(req: Request, res: Response) {
  try {
    const result = await service.createActivityRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateActivity(req: Request, res: Response) {
  try {
    const result = await service.updateActivityRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteActivity(req: Request, res: Response) {
  try {
    await service.deleteActivityRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listStages(req: Request, res: Response) {
  try {
    const result = await service.getStageList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getStage(req: Request, res: Response) {
  try {
    const result = await service.getStageDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createStage(req: Request, res: Response) {
  try {
    const result = await service.createStageRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateStage(req: Request, res: Response) {
  try {
    const result = await service.updateStageRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteStage(req: Request, res: Response) {
  try {
    await service.deleteStageRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listOpportunitys(req: Request, res: Response) {
  try {
    const result = await service.getOpportunityList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getOpportunity(req: Request, res: Response) {
  try {
    const result = await service.getOpportunityDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createOpportunity(req: Request, res: Response) {
  try {
    const result = await service.createOpportunityRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateOpportunity(req: Request, res: Response) {
  try {
    const result = await service.updateOpportunityRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteOpportunity(req: Request, res: Response) {
  try {
    await service.deleteOpportunityRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listQuotes(req: Request, res: Response) {
  try {
    const result = await service.getQuoteList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getQuote(req: Request, res: Response) {
  try {
    const result = await service.getQuoteDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createQuote(req: Request, res: Response) {
  try {
    const result = await service.createQuoteRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateQuote(req: Request, res: Response) {
  try {
    const result = await service.updateQuoteRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteQuote(req: Request, res: Response) {
  try {
    await service.deleteQuoteRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listCustomerAccounts(req: Request, res: Response) {
  try {
    const result = await service.getCustomerAccountList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getCustomerAccount(req: Request, res: Response) {
  try {
    const result = await service.getCustomerAccountDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createCustomerAccount(req: Request, res: Response) {
  try {
    const result = await service.createCustomerAccountRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateCustomerAccount(req: Request, res: Response) {
  try {
    const result = await service.updateCustomerAccountRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteCustomerAccount(req: Request, res: Response) {
  try {
    await service.deleteCustomerAccountRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

