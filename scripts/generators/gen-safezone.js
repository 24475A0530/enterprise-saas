const fs = require('fs');
const path = require('path');
const { writeFile } = require('../build-massive-codebase');

const safeZone = {
  'packages/database/src/algorithms/trie-router.ts': `// Radix / Prefix Trie Router for High-Throughput URL & Path Matching
export interface TrieRouteMatch<T = any> {
  handler: T;
  params: Record<string, string>;
}

class TrieNode<T = any> {
  public children: Map<string, TrieNode<T>> = new Map();
  public paramChild: TrieNode<T> | null = null;
  public paramName: string | null = null;
  public wildcardChild: TrieNode<T> | null = null;
  public handler: T | null = null;
}

export class TrieRouter<T = any> {
  private root: TrieNode<T> = new TrieNode<T>();

  public insert(path: string, handler: T): void {
    const segments = path.split('/').filter(Boolean);
    let curr = this.root;

    for (const seg of segments) {
      if (seg.startsWith(':')) {
        const paramName = seg.slice(1);
        if (!curr.paramChild) {
          curr.paramChild = new TrieNode<T>();
          curr.paramChild.paramName = paramName;
        }
        curr = curr.paramChild;
      } else if (seg === '*') {
        if (!curr.wildcardChild) {
          curr.wildcardChild = new TrieNode<T>();
        }
        curr = curr.wildcardChild;
      } else {
        if (!curr.children.has(seg)) {
          curr.children.set(seg, new TrieNode<T>());
        }
        curr = curr.children.get(seg)!;
      }
    }

    curr.handler = handler;
  }

  public match(path: string): TrieRouteMatch<T> | null {
    const segments = path.split('/').filter(Boolean);
    const params: Record<string, string> = {};
    let curr: TrieNode<T> | null = this.root;

    for (const seg of segments) {
      if (!curr) return null;
      if (curr.children.has(seg)) {
        curr = curr.children.get(seg)!;
      } else if (curr.paramChild) {
        params[curr.paramChild.paramName!] = seg;
        curr = curr.paramChild;
      } else if (curr.wildcardChild) {
        curr = curr.wildcardChild;
        break;
      } else {
        return null;
      }
    }

    if (curr && curr.handler) {
      return { handler: curr.handler, params };
    }
    return null;
  }
}
`,

  'packages/database/src/algorithms/lru-cache.ts': `// O(1) Double-Linked List Least Recently Used (LRU) Cache with Expiry TTL
class LruNode<K, V> {
  public key: K;
  public val: V;
  public expiresAt: number;
  public prev: LruNode<K, V> | null = null;
  public next: LruNode<K, V> | null = null;

  constructor(key: K, val: V, ttlMs: number = 0) {
    this.key = key;
    this.val = val;
    this.expiresAt = ttlMs > 0 ? Date.now() + ttlMs : Infinity;
  }
}

export class LruCache<K, V> {
  private capacity: number;
  private cache: Map<K, LruNode<K, V>> = new Map();
  private head: LruNode<K, V>;
  private tail: LruNode<K, V>;

  constructor(capacity: number = 1000) {
    this.capacity = capacity;
    this.head = new LruNode<any, any>(null, null);
    this.tail = new LruNode<any, any>(null, null);
    this.head.next = this.tail;
    this.tail.prev = this.head;
  }

  public get(key: K): V | null {
    const node = this.cache.get(key);
    if (!node) return null;

    if (Date.now() > node.expiresAt) {
      this.remove(node);
      this.cache.delete(key);
      return null;
    }

    this.moveToHead(node);
    return node.val;
  }

  public set(key: K, val: V, ttlMs: number = 0): void {
    if (this.cache.has(key)) {
      const node = this.cache.get(key)!;
      node.val = val;
      node.expiresAt = ttlMs > 0 ? Date.now() + ttlMs : Infinity;
      this.moveToHead(node);
      return;
    }

    if (this.cache.size >= this.capacity) {
      const lru = this.tail.prev!;
      this.remove(lru);
      this.cache.delete(lru.key);
    }

    const newNode = new LruNode(key, val, ttlMs);
    this.cache.set(key, newNode);
    this.addToHead(newNode);
  }

  private addToHead(node: LruNode<K, V>): void {
    node.prev = this.head;
    node.next = this.head.next;
    this.head.next!.prev = node;
    this.head.next = node;
  }

  private remove(node: LruNode<K, V>): void {
    node.prev!.next = node.next;
    node.next!.prev = node.prev;
  }

  private moveToHead(node: LruNode<K, V>): void {
    this.remove(node);
    this.addToHead(node);
  }
}
`,

  'packages/database/src/algorithms/leaky-bucket.ts': `// Leaky Bucket Rate Limiter with Smooth Egress Flow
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
`
};

for (const [f, c] of Object.entries(safeZone)) {
  writeFile(f, c);
}

console.log('[Safe Zone Complete]');
