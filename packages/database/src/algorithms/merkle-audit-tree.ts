// Cryptographic Merkle Audit Tree for Immutable SIEM Log Verification
import crypto from 'crypto';

export interface AuditLeaf {
  id: string;
  tenantId: string;
  action: string;
  payloadHash: string;
  timestamp: string;
}

export class MerkleAuditTree {
  public static hashLeaf(leaf: AuditLeaf): string {
    const raw = `${leaf.id}|${leaf.tenantId}|${leaf.action}|${leaf.payloadHash}|${leaf.timestamp}`;
    return crypto.createHash('sha256').update(raw).digest('hex');
  }

  public static buildRoot(leaves: AuditLeaf[]): string {
    if (leaves.length === 0) return crypto.createHash('sha256').update('empty_tree').digest('hex');
    let layer = leaves.map(l => this.hashLeaf(l));

    while (layer.length > 1) {
      const nextLayer: string[] = [];
      for (let i = 0; i < layer.length; i += 2) {
        if (i + 1 < layer.length) {
          const combined = layer[i] + layer[i + 1];
          nextLayer.push(crypto.createHash('sha256').update(combined).digest('hex'));
        } else {
          nextLayer.push(layer[i]);
        }
      }
      layer = nextLayer;
    }

    return layer[0];
  }
}
