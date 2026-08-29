export class PerformanceTracer {
  private startTime: number;
  private operationName: string;

  constructor(operationName: string) {
    this.operationName = operationName;
    this.startTime = performance.now();
  }

  public end(): number {
    const duration = performance.now() - this.startTime;
    return Number(duration.toFixed(2));
  }
}

export function traceOperation<T>(name: string, fn: () => T): { result: T; durationMs: number } {
  const tracer = new PerformanceTracer(name);
  const result = fn();
  return { result, durationMs: tracer.end() };
}

export async function traceAsyncOperation<T>(name: string, fn: () => Promise<T>): Promise<{ result: T; durationMs: number }> {
  const tracer = new PerformanceTracer(name);
  const result = await fn();
  return { result, durationMs: tracer.end() };
}
