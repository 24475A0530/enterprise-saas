import { Request, Response } from 'express';
import { ProcurementService } from './procurement.service';

const service = new ProcurementService();

export async function executeSubmitRequisition(req: Request, res: Response) {
  try {
    const result = await service.submitRequisition(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeIssueRfq(req: Request, res: Response) {
  try {
    const result = await service.issueRfq(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeCompareVendorQuotes(req: Request, res: Response) {
  try {
    const result = await service.compareVendorQuotes(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeApprovePurchaseOrder(req: Request, res: Response) {
  try {
    const result = await service.approvePurchaseOrder(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeInspectGoodsReceipt(req: Request, res: Response) {
  try {
    const result = await service.inspectGoodsReceipt(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeScoreVendorPerformance(req: Request, res: Response) {
  try {
    const result = await service.scoreVendorPerformance(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeEnforceSpendLimit(req: Request, res: Response) {
  try {
    const result = await service.enforceSpendLimit(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeRenewContract(req: Request, res: Response) {
  try {
    const result = await service.renewContract(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeDisputeReceiptItem(req: Request, res: Response) {
  try {
    const result = await service.disputeReceiptItem(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeExportProcurementReport(req: Request, res: Response) {
  try {
    const result = await service.exportProcurementReport(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllRequisitions(req: Request, res: Response) {
  try {
    const result = await service.fetchRequisitionList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleRequisition(req: Request, res: Response) {
  try {
    const result = await service.fetchRequisitionById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postRequisition(req: Request, res: Response) {
  try {
    const result = await service.saveRequisition(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putRequisition(req: Request, res: Response) {
  try {
    const result = await service.modifyRequisition(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyRequisition(req: Request, res: Response) {
  try {
    await service.purgeRequisition(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllRfqRequests(req: Request, res: Response) {
  try {
    const result = await service.fetchRfqRequestList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleRfqRequest(req: Request, res: Response) {
  try {
    const result = await service.fetchRfqRequestById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postRfqRequest(req: Request, res: Response) {
  try {
    const result = await service.saveRfqRequest(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putRfqRequest(req: Request, res: Response) {
  try {
    const result = await service.modifyRfqRequest(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyRfqRequest(req: Request, res: Response) {
  try {
    await service.purgeRfqRequest(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllVendorQuotes(req: Request, res: Response) {
  try {
    const result = await service.fetchVendorQuoteList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleVendorQuote(req: Request, res: Response) {
  try {
    const result = await service.fetchVendorQuoteById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postVendorQuote(req: Request, res: Response) {
  try {
    const result = await service.saveVendorQuote(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putVendorQuote(req: Request, res: Response) {
  try {
    const result = await service.modifyVendorQuote(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyVendorQuote(req: Request, res: Response) {
  try {
    await service.purgeVendorQuote(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllPurchaseContracts(req: Request, res: Response) {
  try {
    const result = await service.fetchPurchaseContractList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSinglePurchaseContract(req: Request, res: Response) {
  try {
    const result = await service.fetchPurchaseContractById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postPurchaseContract(req: Request, res: Response) {
  try {
    const result = await service.savePurchaseContract(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putPurchaseContract(req: Request, res: Response) {
  try {
    const result = await service.modifyPurchaseContract(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyPurchaseContract(req: Request, res: Response) {
  try {
    await service.purgePurchaseContract(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllGoodsReceipts(req: Request, res: Response) {
  try {
    const result = await service.fetchGoodsReceiptList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleGoodsReceipt(req: Request, res: Response) {
  try {
    const result = await service.fetchGoodsReceiptById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postGoodsReceipt(req: Request, res: Response) {
  try {
    const result = await service.saveGoodsReceipt(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putGoodsReceipt(req: Request, res: Response) {
  try {
    const result = await service.modifyGoodsReceipt(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyGoodsReceipt(req: Request, res: Response) {
  try {
    await service.purgeGoodsReceipt(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllVendorScorecards(req: Request, res: Response) {
  try {
    const result = await service.fetchVendorScorecardList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleVendorScorecard(req: Request, res: Response) {
  try {
    const result = await service.fetchVendorScorecardById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postVendorScorecard(req: Request, res: Response) {
  try {
    const result = await service.saveVendorScorecard(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putVendorScorecard(req: Request, res: Response) {
  try {
    const result = await service.modifyVendorScorecard(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyVendorScorecard(req: Request, res: Response) {
  try {
    await service.purgeVendorScorecard(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllSpendCategorys(req: Request, res: Response) {
  try {
    const result = await service.fetchSpendCategoryList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleSpendCategory(req: Request, res: Response) {
  try {
    const result = await service.fetchSpendCategoryById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postSpendCategory(req: Request, res: Response) {
  try {
    const result = await service.saveSpendCategory(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putSpendCategory(req: Request, res: Response) {
  try {
    const result = await service.modifySpendCategory(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroySpendCategory(req: Request, res: Response) {
  try {
    await service.purgeSpendCategory(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllApprovalThresholds(req: Request, res: Response) {
  try {
    const result = await service.fetchApprovalThresholdList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleApprovalThreshold(req: Request, res: Response) {
  try {
    const result = await service.fetchApprovalThresholdById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postApprovalThreshold(req: Request, res: Response) {
  try {
    const result = await service.saveApprovalThreshold(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putApprovalThreshold(req: Request, res: Response) {
  try {
    const result = await service.modifyApprovalThreshold(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyApprovalThreshold(req: Request, res: Response) {
  try {
    await service.purgeApprovalThreshold(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllVendorCatalogs(req: Request, res: Response) {
  try {
    const result = await service.fetchVendorCatalogList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleVendorCatalog(req: Request, res: Response) {
  try {
    const result = await service.fetchVendorCatalogById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postVendorCatalog(req: Request, res: Response) {
  try {
    const result = await service.saveVendorCatalog(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putVendorCatalog(req: Request, res: Response) {
  try {
    const result = await service.modifyVendorCatalog(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyVendorCatalog(req: Request, res: Response) {
  try {
    await service.purgeVendorCatalog(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllPaymentTerms(req: Request, res: Response) {
  try {
    const result = await service.fetchPaymentTermList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSinglePaymentTerm(req: Request, res: Response) {
  try {
    const result = await service.fetchPaymentTermById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postPaymentTerm(req: Request, res: Response) {
  try {
    const result = await service.savePaymentTerm(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putPaymentTerm(req: Request, res: Response) {
  try {
    const result = await service.modifyPaymentTerm(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyPaymentTerm(req: Request, res: Response) {
  try {
    await service.purgePaymentTerm(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

