import { FinanceService } from '../apps/business-service/src/modules/finance/finance.service';

describe('Enterprise Suite: Finance', () => {
  let s: FinanceService;

  beforeEach(() => {
    s = new FinanceService();
  });

  it('should test postJournalEntry', async () => {
    const res = await s.postJournalEntry({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test closeFiscalPeriod', async () => {
    const res = await s.closeFiscalPeriod({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test reconcileBankStatement', async () => {
    const res = await s.reconcileBankStatement({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test generateBalanceSheet', async () => {
    const res = await s.generateBalanceSheet({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test computeTaxLiability', async () => {
    const res = await s.computeTaxLiability({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test adjustCurrencyRevaluation', async () => {
    const res = await s.adjustCurrencyRevaluation({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test lockLedgerPeriod', async () => {
    const res = await s.lockLedgerPeriod({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test auditLedgerIntegrity', async () => {
    const res = await s.auditLedgerIntegrity({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test exportFinancialBundle', async () => {
    const res = await s.exportFinancialBundle({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test scheduleRecurringJournal', async () => {
    const res = await s.scheduleRecurringJournal({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should list GeneralLedger', async () => {
    const res = await s.fetchGeneralLedgerList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list JournalEntry', async () => {
    const res = await s.fetchJournalEntryList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list AccountChart', async () => {
    const res = await s.fetchAccountChartList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list FiscalYear', async () => {
    const res = await s.fetchFiscalYearList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list TaxJurisdiction', async () => {
    const res = await s.fetchTaxJurisdictionList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list BalanceSheet', async () => {
    const res = await s.fetchBalanceSheetList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list CashFlowStatement', async () => {
    const res = await s.fetchCashFlowStatementList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list ReconciliationJob', async () => {
    const res = await s.fetchReconciliationJobList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list CurrencyRate', async () => {
    const res = await s.fetchCurrencyRateList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list BankFeed', async () => {
    const res = await s.fetchBankFeedList();
    expect(Array.isArray(res.items)).toBe(true);
  });

});
