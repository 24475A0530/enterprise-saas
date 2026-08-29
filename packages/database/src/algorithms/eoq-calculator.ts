// Economic Order Quantity (EOQ) & Safety Stock Algorithm for Inventory Control
export interface InventoryOptimizationParams {
  annualDemandUnits: number;
  orderCostPerOrder: number;
  holdingCostPerUnitYear: number;
  leadTimeDays: number;
  dailyDemandStdDev: number;
  serviceLevelZScore: number; // e.g. 1.65 for 95%, 2.33 for 99%
}

export interface InventoryOptimizationResult {
  eoqUnits: number;
  reorderPointUnits: number;
  safetyStockUnits: number;
  totalAnnualOrderingCost: number;
  totalAnnualHoldingCost: number;
  totalAnnualCost: number;
  ordersPerYear: number;
}

export class InventoryOptimizer {
  public static calculate(params: InventoryOptimizationParams): InventoryOptimizationResult {
    const { annualDemandUnits, orderCostPerOrder, holdingCostPerUnitYear, leadTimeDays, dailyDemandStdDev, serviceLevelZScore } = params;

    // EOQ formula: sqrt((2 * Demand * OrderCost) / HoldingCost)
    const eoq = Math.sqrt((2 * annualDemandUnits * orderCostPerOrder) / holdingCostPerUnitYear);
    const roundedEoq = Math.round(eoq);

    const averageDailyDemand = annualDemandUnits / 365;
    const leadTimeDemand = averageDailyDemand * leadTimeDays;
    
    // Safety Stock: Z * sqrt(LeadTime) * StdDev
    const safetyStock = serviceLevelZScore * Math.sqrt(leadTimeDays) * dailyDemandStdDev;
    const reorderPoint = Math.round(leadTimeDemand + safetyStock);

    const ordersPerYear = annualDemandUnits / (roundedEoq || 1);
    const annualOrderingCost = ordersPerYear * orderCostPerOrder;
    const annualHoldingCost = (roundedEoq / 2) * holdingCostPerUnitYear;
    const totalCost = annualOrderingCost + annualHoldingCost;

    return {
      eoqUnits: roundedEoq,
      reorderPointUnits: reorderPoint,
      safetyStockUnits: Math.round(safetyStock),
      totalAnnualOrderingCost: Number(annualOrderingCost.toFixed(2)),
      totalAnnualHoldingCost: Number(annualHoldingCost.toFixed(2)),
      totalAnnualCost: Number(totalCost.toFixed(2)),
      ordersPerYear: Number(ordersPerYear.toFixed(1))
    };
  }
}
