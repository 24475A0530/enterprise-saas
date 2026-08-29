export interface TokenBucketOptions {
  capacity: number;
  refillRatePerSecond: number;
}

export class TokenBucketRateLimiter {
  private buckets: Map<string, { tokens: number; lastRefill: number }> = new Map();
  private capacity: number;
  private refillRate: number;

  constructor(options: TokenBucketOptions = { capacity: 100, refillRatePerSecond: 10 }) {
    this.capacity = options.capacity;
    this.refillRate = options.refillRatePerSecond;
  }

  public consume(key: string, tokensRequested: number = 1): { allowed: boolean; remainingTokens: number; resetTimeMs: number } {
    const now = Date.now();
    let bucket = this.buckets.get(key);

    if (!bucket) {
      bucket = { tokens: this.capacity, lastRefill: now };
      this.buckets.set(key, bucket);
    }

    // Calculate token replenishment
    const elapsedSeconds = (now - bucket.lastRefill) / 1000;
    bucket.tokens = Math.min(this.capacity, bucket.tokens + (elapsedSeconds * this.refillRate));
    bucket.lastRefill = now;

    if (bucket.tokens >= tokensRequested) {
      bucket.tokens -= tokensRequested;
      return { allowed: true, remainingTokens: Math.floor(bucket.tokens), resetTimeMs: 0 };
    }

    const deficit = tokensRequested - bucket.tokens;
    const waitTimeMs = Math.ceil((deficit / this.refillRate) * 1000);
    return { allowed: false, remainingTokens: 0, resetTimeMs: waitTimeMs };
  }
}
