// Holt-Winters Triple Exponential Smoothing for SaaS MRR & Churn Forecasting
export interface TimeSeriesPoint {
  period: number;
  value: number;
}

export interface ForecastResult {
  fittedValues: number[];
  forecastedValues: number[];
  alpha: number;
  beta: number;
  gamma: number;
  meanAbsolutePercentageError: number;
}

export class HoltWintersForecaster {
  public static forecast(
    history: number[],
    forecastPeriods: number = 6,
    seasonLength: number = 4,
    alpha: number = 0.2,
    beta: number = 0.1,
    gamma: number = 0.3
  ): ForecastResult {
    const n = history.length;
    if (n < seasonLength * 2) {
      throw new Error('Historical data points must be at least twice the seasonal period length.');
    }

    let level = history[0];
    let trend = (history[seasonLength] - history[0]) / seasonLength;
    const seasonals: number[] = [];

    for (let i = 0; i < seasonLength; i++) {
      seasonals.push(history[i] / (level || 1));
    }

    const fitted: number[] = [];

    for (let i = 0; i < n; i++) {
      const val = history[i];
      const prevLevel = level;
      const prevTrend = trend;
      const seasonalIdx = i % seasonLength;

      level = alpha * (val / (seasonals[seasonalIdx] || 1)) + (1 - alpha) * (prevLevel + prevTrend);
      trend = beta * (level - prevLevel) + (1 - beta) * prevTrend;
      seasonals[seasonalIdx] = gamma * (val / (level || 1)) + (1 - gamma) * seasonals[seasonalIdx];

      fitted.push(Number(((prevLevel + prevTrend) * seasonals[seasonalIdx]).toFixed(2)));
    }

    const forecasted: number[] = [];
    for (let m = 1; m <= forecastPeriods; m++) {
      const seasonalIdx = (n + m - 1) % seasonLength;
      const forecastVal = (level + m * trend) * seasonals[seasonalIdx];
      forecasted.push(Number(Math.max(0, forecastVal).toFixed(2)));
    }

    let mapeSum = 0;
    let mapeCount = 0;
    for (let i = seasonLength; i < n; i++) {
      if (history[i] !== 0) {
        mapeSum += Math.abs((history[i] - fitted[i]) / history[i]);
        mapeCount++;
      }
    }
    const mape = mapeCount > 0 ? Number(((mapeSum / mapeCount) * 100).toFixed(2)) : 0;

    return {
      fittedValues: fitted,
      forecastedValues: forecasted,
      alpha,
      beta,
      gamma,
      meanAbsolutePercentageError: mape
    };
  }
}
