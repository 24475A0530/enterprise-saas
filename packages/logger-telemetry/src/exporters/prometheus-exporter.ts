// Prometheus OpenMetrics Metric Collector & Exporter
export class PrometheusMetricCollector {
  private counters: Map<string, number> = new Map();
  private gauges: Map<string, number> = new Map();
  private histograms: Map<string, number[]> = new Map();

  public incrementCounter(name: string, value: number = 1, labels: Record<string, string> = {}): void {
    const key = this.formatKey(name, labels);
    this.counters.set(key, (this.counters.get(key) || 0) + value);
  }

  public setGauge(name: string, value: number, labels: Record<string, string> = {}): void {
    const key = this.formatKey(name, labels);
    this.gauges.set(key, value);
  }

  public observeHistogram(name: string, value: number, labels: Record<string, string> = {}): void {
    const key = this.formatKey(name, labels);
    if (!this.histograms.has(key)) {
      this.histograms.set(key, []);
    }
    this.histograms.get(key)!.push(value);
  }

  public exportMetrics(): string {
    let output = '# HELP omniscale_saas_metrics Enterprise OpenMetrics Output\n# TYPE omniscale_saas_metrics gauge\n';

    for (const [key, val] of this.counters.entries()) {
      output += `${key}_total ${val}\n`;
    }
    for (const [key, val] of this.gauges.entries()) {
      output += `${key} ${val}\n`;
    }
    return output;
  }

  private formatKey(name: string, labels: Record<string, string>): string {
    const labelStr = Object.entries(labels).map(([k, v]) => `${k}="${v}"`).join(',');
    return labelStr ? `${name}{${labelStr}}` : name;
  }
}
