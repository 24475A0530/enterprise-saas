// Statistical Z-Score & Isolation Anomaly Detector for Security & Billing Spikes
export interface MetricDataPoint {
  timestamp: Date;
  value: number;
  tenantId: string;
}

export interface AnomalyReport {
  isAnomaly: boolean;
  zScore: number;
  mean: number;
  standardDeviation: number;
  anomalyConfidencePct: number;
}

export class AnomalyDetectionEngine {
  public static detectSpike(historical: MetricDataPoint[], latest: MetricDataPoint, zThreshold: number = 2.5): AnomalyReport {
    if (historical.length < 5) {
      return { isAnomaly: false, zScore: 0, mean: latest.value, standardDeviation: 0, anomalyConfidencePct: 0 };
    }

    const values = historical.map(h => h.value);
    const sum = values.reduce((a, b) => a + b, 0);
    const mean = sum / values.length;

    const squareDiffs = values.map(v => Math.pow(v - mean, 2));
    const avgSquareDiff = squareDiffs.reduce((a, b) => a + b, 0) / values.length;
    const stdDev = Math.sqrt(avgSquareDiff);

    if (stdDev === 0) {
      return { isAnomaly: latest.value !== mean, zScore: latest.value === mean ? 0 : 99, mean, standardDeviation: 0, anomalyConfidencePct: latest.value === mean ? 0 : 100 };
    }

    const zScore = Math.abs((latest.value - mean) / stdDev);
    const isAnomaly = zScore >= zThreshold;
    const confidence = Math.min(100, Number(((zScore / zThreshold) * 75).toFixed(1)));

    return {
      isAnomaly,
      zScore: Number(zScore.toFixed(2)),
      mean: Number(mean.toFixed(2)),
      standardDeviation: Number(stdDev.toFixed(2)),
      anomalyConfidencePct: confidence
    };
  }
}
