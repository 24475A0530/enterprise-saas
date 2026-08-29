// 1D Kalman Filter for Sensor & Metric Noise Reduction
export class KalmanFilter {
  private r: number; // Measurement Noise
  private q: number; // Process Noise
  private a: number; // State Transition
  private b: number; // Control
  private c: number; // Measurement
  private cov: number = NaN;
  private x: number = NaN;

  constructor(R: number = 1, Q: number = 1, A: number = 1, B: number = 0, C: number = 1) {
    this.r = R;
    this.q = Q;
    this.a = A;
    this.b = B;
    this.c = C;
  }

  public filter(measurement: number, u: number = 0): number {
    if (isNaN(this.x)) {
      this.x = (1 / this.c) * measurement;
      this.cov = (1 / this.c) * this.r * (1 / this.c);
    } else {
      // Prediction step
      const predX = this.a * this.x + this.b * u;
      const predCov = this.a * this.cov * this.a + this.q;

      // Update step
      const K = predCov * this.c * (1 / (this.c * predCov * this.c + this.r));
      this.x = predX + K * (measurement - this.c * predX);
      this.cov = predCov - K * this.c * predCov;
    }

    return Number(this.x.toFixed(3));
  }
}
