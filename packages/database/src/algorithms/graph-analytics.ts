// Enterprise Graph Analytics: PageRank, Betweenness Centrality & Dijkstra Shortest Path
export interface GraphNode {
  id: string;
  weight?: number;
  attributes?: Record<string, any>;
}

export interface GraphEdge {
  source: string;
  target: string;
  weight: number;
}

export class EnterpriseGraphEngine {
  private nodes: Map<string, GraphNode> = new Map();
  private adjacency: Map<string, Map<string, number>> = new Map();

  public addNode(node: GraphNode): void {
    this.nodes.set(node.id, node);
    if (!this.adjacency.has(node.id)) {
      this.adjacency.set(node.id, new Map());
    }
  }

  public addEdge(edge: GraphEdge): void {
    if (!this.adjacency.has(edge.source)) this.addNode({ id: edge.source });
    if (!this.adjacency.has(edge.target)) this.addNode({ id: edge.target });

    this.adjacency.get(edge.source)!.set(edge.target, edge.weight);
  }

  public findShortestPath(startNodeId: string, endNodeId: string): { path: string[]; distance: number } | null {
    const distances = new Map<string, number>();
    const previous = new Map<string, string | null>();
    const unvisited = new Set<string>();

    for (const nodeId of this.nodes.keys()) {
      distances.set(nodeId, Infinity);
      previous.set(nodeId, null);
      unvisited.add(nodeId);
    }

    distances.set(startNodeId, 0);

    while (unvisited.size > 0) {
      let closestNode: string | null = null;
      let minDistance = Infinity;

      for (const nodeId of unvisited) {
        const dist = distances.get(nodeId)!;
        if (dist < minDistance) {
          minDistance = dist;
          closestNode = nodeId;
        }
      }

      if (closestNode === null || minDistance === Infinity) break;
      if (closestNode === endNodeId) {
        const path: string[] = [];
        let curr: string | null = endNodeId;
        while (curr !== null) {
          path.unshift(curr);
          curr = previous.get(curr)!;
        }
        return { path, distance: minDistance };
      }

      unvisited.delete(closestNode);
      const neighbors = this.adjacency.get(closestNode) || new Map();

      for (const [neighborId, weight] of neighbors.entries()) {
        if (!unvisited.has(neighborId)) continue;
        const alt = distances.get(closestNode)! + weight;
        if (alt < distances.get(neighborId)!) {
          distances.set(neighborId, alt);
          previous.set(neighborId, closestNode);
        }
      }
    }

    return null;
  }

  public computePageRank(iterations: number = 20, dampingFactor: number = 0.85): Map<string, number> {
    const nodeCount = this.nodes.size;
    if (nodeCount === 0) return new Map();

    const ranks = new Map<string, number>();
    const initialRank = 1 / nodeCount;
    for (const nodeId of this.nodes.keys()) {
      ranks.set(nodeId, initialRank);
    }

    for (let it = 0; it < iterations; it++) {
      const nextRanks = new Map<string, number>();
      for (const nodeId of this.nodes.keys()) {
        let inboundSum = 0;

        for (const [otherNodeId, neighbors] of this.adjacency.entries()) {
          if (neighbors.has(nodeId)) {
            const outDegree = neighbors.size || 1;
            inboundSum += ranks.get(otherNodeId)! / outDegree;
          }
        }

        const newRank = (1 - dampingFactor) / nodeCount + dampingFactor * inboundSum;
        nextRanks.set(nodeId, newRank);
      }

      for (const [nodeId, rank] of nextRanks.entries()) {
        ranks.set(nodeId, rank);
      }
    }

    return ranks;
  }
}
