// Multi-Jurisdiction SaaS VAT / GST / Sales Tax Calculator
export interface TaxCalculationParams {
  amountSubtotal: number;
  countryCode: string; // ISO 2-letter
  stateProvinceCode?: string;
  isB2bTaxExempt?: boolean;
  taxIdNumber?: string;
}

export interface TaxCalculationResult {
  taxableAmount: number;
  taxRatePct: number;
  taxAmount: number;
  totalAmount: number;
  jurisdiction: string;
  isReverseChargeApplied: boolean;
}

export class TaxCalculationEngine {
  private static vatRates: Record<string, number> = {
    GB: 20.0,
    DE: 19.0,
    FR: 20.0,
    NL: 21.0,
    AU: 10.0,
    CA: 13.0, // Harmonized Sales Tax
    US: 8.25, // Average State + Local
    IN: 18.0, // GST
    SG: 9.0   // GST
  };

  public static compute(params: TaxCalculationParams): TaxCalculationResult {
    const { amountSubtotal, countryCode, isB2bTaxExempt } = params;

    // B2B Reverse Charge in EU / cross-border
    if (isB2bTaxExempt && countryCode !== 'US') {
      return {
        taxableAmount: amountSubtotal,
        taxRatePct: 0,
        taxAmount: 0,
        totalAmount: amountSubtotal,
        jurisdiction: `${countryCode} (B2B Reverse Charge)`,
        isReverseChargeApplied: true
      };
    }

    const rate = this.vatRates[countryCode.toUpperCase()] || 0;
    const taxAmount = Number(((amountSubtotal * rate) / 100).toFixed(2));
    const totalAmount = Number((amountSubtotal + taxAmount).toFixed(2));

    return {
      taxableAmount: amountSubtotal,
      taxRatePct: rate,
      taxAmount,
      totalAmount,
      jurisdiction: countryCode.toUpperCase(),
      isReverseChargeApplied: false
    };
  }
}
