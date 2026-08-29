// Consistent Hash Ring for Distributed Multi-Tenant Sharding & Cache Partitioning
import crypto from 'crypto';

export class ConsistentHashRing {
  private ring: Map<number, string> = new Map();
  private sortedKeys: number[] = [];
  private virtualNodes: number;

  constructor(nodes: string[] = [], virtualNodes: number = 100) {
    this.virtualNodes = virtualNodes;
    nodes.forEach(node => this.addNode(node));
  }

  public addNode(node: string): void {
    for (let i = 0; i < this.virtualNodes; i++) {
      const hash = this.hashKey(`${node}#${i}`);
      this.ring.set(hash, node);
      this.sortedKeys.push(hash);
    }
    this.sortedKeys.sort((a, b) => a - b);
  }

  public removeNode(node: string): void {
    for (let i = 0; i < this.virtualNodes; i++) {
      const hash = this.hashKey(`${node}#${i}`);
      this.ring.delete(hash);
      const idx = this.sortedKeys.indexOf(hash);
      if (idx !== -1) this.sortedKeys.splice(idx, 1);
    }
  }

  public getNode(key: string): string | null {
    if (this.sortedKeys.length === 0) return null;
    const hash = this.hashKey(key);

    for (const nodeHash of this.sortedKeys) {
      if (hash <= nodeHash) {
        return this.ring.get(nodeHash) || null;
      }
    }
    return this.ring.get(this.sortedKeys[0]) || null;
  }

  private hashKey(key: string): number {
    const digest = crypto.createHash('md5').update(key).digest();
    return digest.readUInt32BE(0);
  }
}
