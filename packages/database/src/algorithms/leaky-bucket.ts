// Leaky Bucket Rate Limiter with Smooth Egress Flow
export class LeakyBucketLimiter {
  private capacity: number;
  private leakRatePerMs: number;
  private currentWaterLevel: number = 0;
  private lastLeakTimestamp: number = Date.now();

  constructor(capacity: number = 100, leakRatePerSecond: number = 10) {
    this.capacity = capacity;
    this.leakRatePerMs = leakRatePerSecond / 1000;
  }

  public allowRequest(waterCost: number = 1): boolean {
    this.leak();

    if (this.currentWaterLevel + waterCost <= this.capacity) {
      this.currentWaterLevel += waterCost;
      return true;
    }

    return false;
  }

  private leak(): void {
    const now = Date.now();
    const elapsed = now - this.lastLeakTimestamp;
    const leaked = elapsed * this.leakRatePerMs;

    this.currentWaterLevel = Math.max(0, this.currentWaterLevel - leaked);
    this.lastLeakTimestamp = now;
  }
}
