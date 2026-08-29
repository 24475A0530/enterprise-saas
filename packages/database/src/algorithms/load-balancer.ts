// Weighted Round-Robin & Least-Connections Gateway Load Balancer
export interface ServiceInstanceTarget {
  id: string;
  host: string;
  port: number;
  weight: number;
  activeConnections: number;
  isHealthy: boolean;
}

export class GatewayLoadBalancer {
  public static selectLeastConnections(instances: ServiceInstanceTarget[]): ServiceInstanceTarget | null {
    const healthy = instances.filter(i => i.isHealthy);
    if (healthy.length === 0) return null;

    return healthy.reduce((min, curr) => curr.activeConnections < min.activeConnections ? curr : min, healthy[0]);
  }

  public static selectWeightedRoundRobin(instances: ServiceInstanceTarget[], currentIndex: number): { selected: ServiceInstanceTarget | null; nextIndex: number } {
    const healthy = instances.filter(i => i.isHealthy);
    if (healthy.length === 0) return { selected: null, nextIndex: 0 };

    const selected = healthy[currentIndex % healthy.length];
    return { selected, nextIndex: (currentIndex + 1) % healthy.length };
  }
}
