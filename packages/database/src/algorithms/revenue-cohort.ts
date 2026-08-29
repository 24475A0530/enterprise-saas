// SaaS Revenue Retention & Cohort Matrix Generator
export interface CustomerSubscriptionRecord {
  customerId: string;
  cohortMonth: string; // YYYY-MM
  activityMonth: string; // YYYY-MM
  mrrAmount: number;
}

export interface CohortMatrixRow {
  cohort: string;
  initialCustomers: number;
  initialMrr: number;
  retentionByMonth: { monthIndex: number; customerRetentionPct: number; netRevenueRetentionPct: number }[];
}

export class RevenueCohortAnalyzer {
  public static generateMatrix(records: CustomerSubscriptionRecord[]): CohortMatrixRow[] {
    const cohorts = new Map<string, CustomerSubscriptionRecord[]>();
    records.forEach(r => {
      if (!cohorts.has(r.cohortMonth)) cohorts.set(r.cohortMonth, []);
      cohorts.get(r.cohortMonth)!.push(r);
    });

    const rows: CohortMatrixRow[] = [];
    cohorts.forEach((cohortRecords, cohortMonth) => {
      const initialCustomers = new Set(cohortRecords.filter(r => r.activityMonth === cohortMonth).map(r => r.customerId)).size;
      const initialMrr = cohortRecords.filter(r => r.activityMonth === cohortMonth).reduce((sum, r) => sum + r.mrrAmount, 0);

      const months = Array.from(new Set(cohortRecords.map(r => r.activityMonth))).sort();
      const retentionByMonth = months.map((m, idx) => {
        const monthRecords = cohortRecords.filter(r => r.activityMonth === m);
        const activeCustCount = new Set(monthRecords.map(r => r.customerId)).size;
        const activeMrr = monthRecords.reduce((sum, r) => sum + r.mrrAmount, 0);

        return {
          monthIndex: idx,
          customerRetentionPct: initialCustomers ? Number(((activeCustCount / initialCustomers) * 100).toFixed(1)) : 0,
          netRevenueRetentionPct: initialMrr ? Number(((activeMrr / initialMrr) * 100).toFixed(1)) : 0
        };
      });

      rows.push({ cohort: cohortMonth, initialCustomers, initialMrr, retentionByMonth });
    });

    return rows;
  }
}
