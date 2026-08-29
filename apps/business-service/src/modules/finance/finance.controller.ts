import { Request, Response } from 'express';
import { FinanceService } from './finance.service';

const service = new FinanceService();

export async function executePostJournalEntry(req: Request, res: Response) {
  try {
    const result = await service.postJournalEntry(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeCloseFiscalPeriod(req: Request, res: Response) {
  try {
    const result = await service.closeFiscalPeriod(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeReconcileBankStatement(req: Request, res: Response) {
  try {
    const result = await service.reconcileBankStatement(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeGenerateBalanceSheet(req: Request, res: Response) {
  try {
    const result = await service.generateBalanceSheet(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeComputeTaxLiability(req: Request, res: Response) {
  try {
    const result = await service.computeTaxLiability(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeAdjustCurrencyRevaluation(req: Request, res: Response) {
  try {
    const result = await service.adjustCurrencyRevaluation(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeLockLedgerPeriod(req: Request, res: Response) {
  try {
    const result = await service.lockLedgerPeriod(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeAuditLedgerIntegrity(req: Request, res: Response) {
  try {
    const result = await service.auditLedgerIntegrity(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeExportFinancialBundle(req: Request, res: Response) {
  try {
    const result = await service.exportFinancialBundle(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeScheduleRecurringJournal(req: Request, res: Response) {
  try {
    const result = await service.scheduleRecurringJournal(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllGeneralLedgers(req: Request, res: Response) {
  try {
    const result = await service.fetchGeneralLedgerList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleGeneralLedger(req: Request, res: Response) {
  try {
    const result = await service.fetchGeneralLedgerById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postGeneralLedger(req: Request, res: Response) {
  try {
    const result = await service.saveGeneralLedger(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putGeneralLedger(req: Request, res: Response) {
  try {
    const result = await service.modifyGeneralLedger(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyGeneralLedger(req: Request, res: Response) {
  try {
    await service.purgeGeneralLedger(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllJournalEntrys(req: Request, res: Response) {
  try {
    const result = await service.fetchJournalEntryList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleJournalEntry(req: Request, res: Response) {
  try {
    const result = await service.fetchJournalEntryById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postJournalEntry(req: Request, res: Response) {
  try {
    const result = await service.saveJournalEntry(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putJournalEntry(req: Request, res: Response) {
  try {
    const result = await service.modifyJournalEntry(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyJournalEntry(req: Request, res: Response) {
  try {
    await service.purgeJournalEntry(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllAccountCharts(req: Request, res: Response) {
  try {
    const result = await service.fetchAccountChartList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleAccountChart(req: Request, res: Response) {
  try {
    const result = await service.fetchAccountChartById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postAccountChart(req: Request, res: Response) {
  try {
    const result = await service.saveAccountChart(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putAccountChart(req: Request, res: Response) {
  try {
    const result = await service.modifyAccountChart(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyAccountChart(req: Request, res: Response) {
  try {
    await service.purgeAccountChart(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllFiscalYears(req: Request, res: Response) {
  try {
    const result = await service.fetchFiscalYearList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleFiscalYear(req: Request, res: Response) {
  try {
    const result = await service.fetchFiscalYearById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postFiscalYear(req: Request, res: Response) {
  try {
    const result = await service.saveFiscalYear(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putFiscalYear(req: Request, res: Response) {
  try {
    const result = await service.modifyFiscalYear(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyFiscalYear(req: Request, res: Response) {
  try {
    await service.purgeFiscalYear(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllTaxJurisdictions(req: Request, res: Response) {
  try {
    const result = await service.fetchTaxJurisdictionList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleTaxJurisdiction(req: Request, res: Response) {
  try {
    const result = await service.fetchTaxJurisdictionById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postTaxJurisdiction(req: Request, res: Response) {
  try {
    const result = await service.saveTaxJurisdiction(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putTaxJurisdiction(req: Request, res: Response) {
  try {
    const result = await service.modifyTaxJurisdiction(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyTaxJurisdiction(req: Request, res: Response) {
  try {
    await service.purgeTaxJurisdiction(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllBalanceSheets(req: Request, res: Response) {
  try {
    const result = await service.fetchBalanceSheetList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleBalanceSheet(req: Request, res: Response) {
  try {
    const result = await service.fetchBalanceSheetById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postBalanceSheet(req: Request, res: Response) {
  try {
    const result = await service.saveBalanceSheet(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putBalanceSheet(req: Request, res: Response) {
  try {
    const result = await service.modifyBalanceSheet(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyBalanceSheet(req: Request, res: Response) {
  try {
    await service.purgeBalanceSheet(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllCashFlowStatements(req: Request, res: Response) {
  try {
    const result = await service.fetchCashFlowStatementList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleCashFlowStatement(req: Request, res: Response) {
  try {
    const result = await service.fetchCashFlowStatementById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postCashFlowStatement(req: Request, res: Response) {
  try {
    const result = await service.saveCashFlowStatement(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putCashFlowStatement(req: Request, res: Response) {
  try {
    const result = await service.modifyCashFlowStatement(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyCashFlowStatement(req: Request, res: Response) {
  try {
    await service.purgeCashFlowStatement(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllReconciliationJobs(req: Request, res: Response) {
  try {
    const result = await service.fetchReconciliationJobList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleReconciliationJob(req: Request, res: Response) {
  try {
    const result = await service.fetchReconciliationJobById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postReconciliationJob(req: Request, res: Response) {
  try {
    const result = await service.saveReconciliationJob(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putReconciliationJob(req: Request, res: Response) {
  try {
    const result = await service.modifyReconciliationJob(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyReconciliationJob(req: Request, res: Response) {
  try {
    await service.purgeReconciliationJob(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllCurrencyRates(req: Request, res: Response) {
  try {
    const result = await service.fetchCurrencyRateList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleCurrencyRate(req: Request, res: Response) {
  try {
    const result = await service.fetchCurrencyRateById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postCurrencyRate(req: Request, res: Response) {
  try {
    const result = await service.saveCurrencyRate(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putCurrencyRate(req: Request, res: Response) {
  try {
    const result = await service.modifyCurrencyRate(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyCurrencyRate(req: Request, res: Response) {
  try {
    await service.purgeCurrencyRate(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllBankFeeds(req: Request, res: Response) {
  try {
    const result = await service.fetchBankFeedList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleBankFeed(req: Request, res: Response) {
  try {
    const result = await service.fetchBankFeedById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postBankFeed(req: Request, res: Response) {
  try {
    const result = await service.saveBankFeed(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putBankFeed(req: Request, res: Response) {
  try {
    const result = await service.modifyBankFeed(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyBankFeed(req: Request, res: Response) {
  try {
    await service.purgeBankFeed(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

