// Resilient Microservice Circuit Breaker Pattern for Ingress Gateway
export enum CircuitState {
  CLOSED,
  OPEN,
  HALF_OPEN
}

export interface CircuitBreakerOptions {
  failureThreshold: number;
  recoveryTimeMs: number;
  monitorTimeoutMs: number;
}

export class CircuitBreaker {
  private state: CircuitState = CircuitState.CLOSED;
  private failureCount: number = 0;
  private nextAttemptTime: number = 0;
  private options: CircuitBreakerOptions;

  constructor(options: CircuitBreakerOptions = { failureThreshold: 5, recoveryTimeMs: 15000, monitorTimeoutMs: 5000 }) {
    this.options = options;
  }

  public async execute<T>(action: () => Promise<T>): Promise<T> {
    if (this.state === CircuitState.OPEN) {
      if (Date.now() > this.nextAttemptTime) {
        this.state = CircuitState.HALF_OPEN;
      } else {
        throw new Error('[CircuitBreaker] Circuit is OPEN. Request shed to prevent cascading failure.');
      }
    }

    try {
      const result = await action();
      this.handleSuccess();
      return result;
    } catch (err) {
      this.handleFailure();
      throw err;
    }
  }

  private handleSuccess(): void {
    this.failureCount = 0;
    this.state = CircuitState.CLOSED;
  }

  private handleFailure(): void {
    this.failureCount++;
    if (this.failureCount >= this.options.failureThreshold) {
      this.state = CircuitState.OPEN;
      this.nextAttemptTime = Date.now() + this.options.recoveryTimeMs;
    }
  }

  public getState(): CircuitState {
    return this.state;
  }
}
