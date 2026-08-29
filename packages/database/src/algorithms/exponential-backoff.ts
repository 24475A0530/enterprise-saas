// Exponential Backoff with Jitter for Resilient Distributed Retries
export interface RetryPolicyConfig {
  maxRetries: number;
  initialDelayMs: number;
  maxDelayMs: number;
  backoffFactor: number;
  jitterPct: number;
}

export class ResilientRetryHandler {
  private config: RetryPolicyConfig;

  constructor(config: Partial<RetryPolicyConfig> = {}) {
    this.config = {
      maxRetries: config.maxRetries || 5,
      initialDelayMs: config.initialDelayMs || 200,
      maxDelayMs: config.maxDelayMs || 10000,
      backoffFactor: config.backoffFactor || 2,
      jitterPct: config.jitterPct || 0.2
    };
  }

  public async executeWithRetry<T>(task: (attempt: number) => Promise<T>): Promise<T> {
    let attempt = 0;

    while (attempt < this.config.maxRetries) {
      try {
        return await task(attempt + 1);
      } catch (err: any) {
        attempt++;
        if (attempt >= this.config.maxRetries) {
          throw new Error(`[ResilientRetryHandler] Max retries (${this.config.maxRetries}) exceeded. Last error: ${err.message}`);
        }

        const calculatedDelay = Math.min(
          this.config.maxDelayMs,
          this.config.initialDelayMs * Math.pow(this.config.backoffFactor, attempt)
        );

        // Apply full jitter
        const jitter = calculatedDelay * this.config.jitterPct * (Math.random() * 2 - 1);
        const finalDelay = Math.max(10, calculatedDelay + jitter);

        await new Promise(r => setTimeout(r, finalDelay));
      }
    }

    throw new Error('[ResilientRetryHandler] Execution failed.');
  }
}
