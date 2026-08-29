// Probabilistic Bloom Filter for Fast Multi-Tenant Cache Lookups
import crypto from 'crypto';

export class BloomFilter {
  private size: number;
  private hashCount: number;
  private bitArray: Uint8Array;

  constructor(expectedElements: number = 10000, falsePositiveRate: number = 0.01) {
    this.size = Math.ceil(-(expectedElements * Math.log(falsePositiveRate)) / (Math.log(2) ** 2));
    this.hashCount = Math.round((this.size / expectedElements) * Math.log(2));
    this.bitArray = new Uint8Array(Math.ceil(this.size / 8));
  }

  public add(key: string): void {
    const hashes = this.getHashes(key);
    hashes.forEach(bitIndex => {
      const byteIdx = Math.floor(bitIndex / 8);
      const bitOffset = bitIndex % 8;
      this.bitArray[byteIdx] |= (1 << bitOffset);
    });
  }

  public has(key: string): boolean {
    const hashes = this.getHashes(key);
    for (const bitIndex of hashes) {
      const byteIdx = Math.floor(bitIndex / 8);
      const bitOffset = bitIndex % 8;
      if ((this.bitArray[byteIdx] & (1 << bitOffset)) === 0) {
        return false;
      }
    }
    return true;
  }

  private getHashes(key: string): number[] {
    const indices: number[] = [];
    for (let i = 0; i < this.hashCount; i++) {
      const hash = crypto.createHash('md5').update(`${key}:${i}`).digest();
      const intVal = hash.readUInt32BE(0);
      indices.push(intVal % this.size);
    }
    return indices;
  }
}
