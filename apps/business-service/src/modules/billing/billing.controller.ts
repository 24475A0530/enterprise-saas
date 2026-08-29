import { Request, Response } from 'express';
import { BillingService } from './billing.service';

const service = new BillingService();

export async function handleCalculateProration(req: Request, res: Response) {
  try {
    const result = await service.calculateProration(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleProcessStripeWebhook(req: Request, res: Response) {
  try {
    const result = await service.processStripeWebhook(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleGenerateInvoicePdf(req: Request, res: Response) {
  try {
    const result = await service.generateInvoicePdf(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleRecordMeteredUsage(req: Request, res: Response) {
  try {
    const result = await service.recordMeteredUsage(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleApplyDiscount(req: Request, res: Response) {
  try {
    const result = await service.applyDiscount(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleRetryPayment(req: Request, res: Response) {
  try {
    const result = await service.retryPayment(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleCancelSubscription(req: Request, res: Response) {
  try {
    const result = await service.cancelSubscription(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleUpgradePlanTier(req: Request, res: Response) {
  try {
    const result = await service.upgradePlanTier(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleRefundInvoice(req: Request, res: Response) {
  try {
    const result = await service.refundInvoice(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleExportTaxSummary(req: Request, res: Response) {
  try {
    const result = await service.exportTaxSummary(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listPlans(req: Request, res: Response) {
  try {
    const result = await service.getPlanList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getPlan(req: Request, res: Response) {
  try {
    const result = await service.getPlanDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createPlan(req: Request, res: Response) {
  try {
    const result = await service.createPlanRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updatePlan(req: Request, res: Response) {
  try {
    const result = await service.updatePlanRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deletePlan(req: Request, res: Response) {
  try {
    await service.deletePlanRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listSubscriptions(req: Request, res: Response) {
  try {
    const result = await service.getSubscriptionList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getSubscription(req: Request, res: Response) {
  try {
    const result = await service.getSubscriptionDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createSubscription(req: Request, res: Response) {
  try {
    const result = await service.createSubscriptionRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateSubscription(req: Request, res: Response) {
  try {
    const result = await service.updateSubscriptionRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteSubscription(req: Request, res: Response) {
  try {
    await service.deleteSubscriptionRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listInvoices(req: Request, res: Response) {
  try {
    const result = await service.getInvoiceList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getInvoice(req: Request, res: Response) {
  try {
    const result = await service.getInvoiceDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createInvoice(req: Request, res: Response) {
  try {
    const result = await service.createInvoiceRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateInvoice(req: Request, res: Response) {
  try {
    const result = await service.updateInvoiceRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteInvoice(req: Request, res: Response) {
  try {
    await service.deleteInvoiceRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listPaymentMethods(req: Request, res: Response) {
  try {
    const result = await service.getPaymentMethodList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getPaymentMethod(req: Request, res: Response) {
  try {
    const result = await service.getPaymentMethodDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createPaymentMethod(req: Request, res: Response) {
  try {
    const result = await service.createPaymentMethodRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updatePaymentMethod(req: Request, res: Response) {
  try {
    const result = await service.updatePaymentMethodRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deletePaymentMethod(req: Request, res: Response) {
  try {
    await service.deletePaymentMethodRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listUsageRecords(req: Request, res: Response) {
  try {
    const result = await service.getUsageRecordList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getUsageRecord(req: Request, res: Response) {
  try {
    const result = await service.getUsageRecordDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createUsageRecord(req: Request, res: Response) {
  try {
    const result = await service.createUsageRecordRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateUsageRecord(req: Request, res: Response) {
  try {
    const result = await service.updateUsageRecordRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteUsageRecord(req: Request, res: Response) {
  try {
    await service.deleteUsageRecordRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listCoupons(req: Request, res: Response) {
  try {
    const result = await service.getCouponList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getCoupon(req: Request, res: Response) {
  try {
    const result = await service.getCouponDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createCoupon(req: Request, res: Response) {
  try {
    const result = await service.createCouponRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateCoupon(req: Request, res: Response) {
  try {
    const result = await service.updateCouponRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteCoupon(req: Request, res: Response) {
  try {
    await service.deleteCouponRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listTaxRates(req: Request, res: Response) {
  try {
    const result = await service.getTaxRateList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getTaxRate(req: Request, res: Response) {
  try {
    const result = await service.getTaxRateDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createTaxRate(req: Request, res: Response) {
  try {
    const result = await service.createTaxRateRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateTaxRate(req: Request, res: Response) {
  try {
    const result = await service.updateTaxRateRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteTaxRate(req: Request, res: Response) {
  try {
    await service.deleteTaxRateRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listCreditNotes(req: Request, res: Response) {
  try {
    const result = await service.getCreditNoteList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getCreditNote(req: Request, res: Response) {
  try {
    const result = await service.getCreditNoteDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createCreditNote(req: Request, res: Response) {
  try {
    const result = await service.createCreditNoteRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateCreditNote(req: Request, res: Response) {
  try {
    const result = await service.updateCreditNoteRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteCreditNote(req: Request, res: Response) {
  try {
    await service.deleteCreditNoteRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listBillingContacts(req: Request, res: Response) {
  try {
    const result = await service.getBillingContactList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getBillingContact(req: Request, res: Response) {
  try {
    const result = await service.getBillingContactDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createBillingContact(req: Request, res: Response) {
  try {
    const result = await service.createBillingContactRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateBillingContact(req: Request, res: Response) {
  try {
    const result = await service.updateBillingContactRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteBillingContact(req: Request, res: Response) {
  try {
    await service.deleteBillingContactRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listDunningCycles(req: Request, res: Response) {
  try {
    const result = await service.getDunningCycleList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getDunningCycle(req: Request, res: Response) {
  try {
    const result = await service.getDunningCycleDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createDunningCycle(req: Request, res: Response) {
  try {
    const result = await service.createDunningCycleRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateDunningCycle(req: Request, res: Response) {
  try {
    const result = await service.updateDunningCycleRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteDunningCycle(req: Request, res: Response) {
  try {
    await service.deleteDunningCycleRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

