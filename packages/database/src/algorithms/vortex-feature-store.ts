// Vortex Feature Store Point-in-Time As-Of Join Query Engine
export interface FeatureStoreRecord {
  entityId: string;
  featureName: string;
  featureValue: number;
  recordedAt: Date;
}

export class VortexFeatureStore {
  private records: FeatureStoreRecord[] = [];

  public ingest(record: FeatureStoreRecord): void {
    this.records.push(record);
  }

  public asOfJoin(entityId: string, featureName: string, asOfTimestamp: Date): number | null {
    const matching = this.records
      .filter(r => r.entityId === entityId && r.featureName === featureName && r.recordedAt <= asOfTimestamp)
      .sort((a, b) => b.recordedAt.getTime() - a.recordedAt.getTime());

    return matching.length > 0 ? matching[0].featureValue : null;
  }
}
