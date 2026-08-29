// Directed Acyclic Graph (DAG) Topological Sort & Cycle Detector for Workflow Nodes
export interface DagNode {
  id: string;
  dependencies: string[];
}

export class DagCycleDetector {
  public static hasCycle(nodes: DagNode[]): { hasCycle: boolean; cyclePath?: string[] } {
    const adjList = new Map<string, string[]>();
    nodes.forEach(n => adjList.set(n.id, n.dependencies));

    const visited = new Set<string>();
    const recursionStack = new Set<string>();
    let cycleFound = false;

    function dfs(nodeId: string, path: string[]): boolean {
      visited.add(nodeId);
      recursionStack.add(nodeId);

      const neighbors = adjList.get(nodeId) || [];
      for (const neighbor of neighbors) {
        if (!visited.has(neighbor)) {
          if (dfs(neighbor, [...path, neighbor])) return true;
        } else if (recursionStack.has(neighbor)) {
          cycleFound = true;
          return true;
        }
      }

      recursionStack.delete(nodeId);
      return false;
    }

    for (const node of nodes) {
      if (!visited.has(node.id)) {
        if (dfs(node.id, [node.id])) {
          return { hasCycle: true };
        }
      }
    }

    return { hasCycle: false };
  }
}
