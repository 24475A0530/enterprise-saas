// O(1) Double-Linked List Least Recently Used (LRU) Cache with Expiry TTL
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
