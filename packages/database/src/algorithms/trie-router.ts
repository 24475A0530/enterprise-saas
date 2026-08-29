// Radix / Prefix Trie Router for High-Throughput URL & Path Matching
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
