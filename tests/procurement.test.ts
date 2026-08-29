import { ProcurementService } from '../apps/business-service/src/modules/procurement/procurement.service';

describe('Enterprise Suite: Procurement', () => {
  let s: ProcurementService;

  beforeEach(() => {
    s = new ProcurementService();
  });

  it('should test submitRequisition', async () => {
    const res = await s.submitRequisition({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test issueRfq', async () => {
    const res = await s.issueRfq({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test compareVendorQuotes', async () => {
    const res = await s.compareVendorQuotes({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test approvePurchaseOrder', async () => {
    const res = await s.approvePurchaseOrder({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test inspectGoodsReceipt', async () => {
    const res = await s.inspectGoodsReceipt({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test scoreVendorPerformance', async () => {
    const res = await s.scoreVendorPerformance({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test enforceSpendLimit', async () => {
    const res = await s.enforceSpendLimit({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test renewContract', async () => {
    const res = await s.renewContract({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test disputeReceiptItem', async () => {
    const res = await s.disputeReceiptItem({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test exportProcurementReport', async () => {
    const res = await s.exportProcurementReport({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should list Requisition', async () => {
    const res = await s.fetchRequisitionList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list RfqRequest', async () => {
    const res = await s.fetchRfqRequestList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list VendorQuote', async () => {
    const res = await s.fetchVendorQuoteList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list PurchaseContract', async () => {
    const res = await s.fetchPurchaseContractList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list GoodsReceipt', async () => {
    const res = await s.fetchGoodsReceiptList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list VendorScorecard', async () => {
    const res = await s.fetchVendorScorecardList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list SpendCategory', async () => {
    const res = await s.fetchSpendCategoryList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list ApprovalThreshold', async () => {
    const res = await s.fetchApprovalThresholdList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list VendorCatalog', async () => {
    const res = await s.fetchVendorCatalogList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list PaymentTerm', async () => {
    const res = await s.fetchPaymentTermList();
    expect(Array.isArray(res.items)).toBe(true);
  });

});
