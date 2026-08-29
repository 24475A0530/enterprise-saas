// AI / Heuristic Predictive Lead Quality Scoring Engine
export interface LeadScoringAttributes {
  jobTitle?: string;
  companySize?: number;
  annualRevenue?: number;
  industry?: string;
  websiteVisits?: number;
  whitepaperDownloads?: number;
  pricingPageViews?: number;
  emailDomainType?: 'CORPORATE' | 'FREE_MAIL' | 'DISPOSABLE';
}

export class PredictiveLeadScorer {
  public static score(attributes: LeadScoringAttributes): { score: number; qualificationGrade: 'A' | 'B' | 'C' | 'D'; breakdown: Record<string, number> } {
    let score = 0;
    const breakdown: Record<string, number> = {};

    // 1. Corporate Email vs Free Mail
    if (attributes.emailDomainType === 'CORPORATE') {
      score += 25;
      breakdown.corporateDomain = 25;
    } else if (attributes.emailDomainType === 'DISPOSABLE') {
      score -= 50;
      breakdown.disposableDomain = -50;
    }

    // 2. Company Size
    if (attributes.companySize && attributes.companySize > 500) {
      score += 30;
      breakdown.enterpriseSize = 30;
    } else if (attributes.companySize && attributes.companySize > 50) {
      score += 15;
      breakdown.midMarketSize = 15;
    }

    // 3. Behavioral Engagement Signals
    if (attributes.pricingPageViews && attributes.pricingPageViews >= 3) {
      score += 25;
      breakdown.highIntentPricingViews = 25;
    }
    if (attributes.whitepaperDownloads) {
      const pts = Math.min(attributes.whitepaperDownloads * 10, 20);
      score += pts;
      breakdown.contentDownloads = pts;
    }

    score = Math.max(0, Math.min(100, score));

    let qualificationGrade: 'A' | 'B' | 'C' | 'D' = 'D';
    if (score >= 80) qualificationGrade = 'A';
    else if (score >= 60) qualificationGrade = 'B';
    else if (score >= 40) qualificationGrade = 'C';

    return { score, qualificationGrade, breakdown };
  }
}
