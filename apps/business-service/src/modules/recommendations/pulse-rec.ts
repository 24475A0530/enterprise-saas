// PulseRec Multi-Interest Neural Capsule Recommendation Service
export interface UserInteractionVector {
  userId: string;
  categoryAffinity: Record<string, number>;
  recencyWeight: number;
}

export class PulseRecEngine {
  public static calculateAffinity(user: UserInteractionVector, itemCategory: string): number {
    const score = user.categoryAffinity[itemCategory] || 0.1;
    return Number((score * user.recencyWeight).toFixed(3));
  }

  public static rankItems<T extends { id: string; category: string }>(user: UserInteractionVector, items: T[]): T[] {
    return [...items].sort((a, b) => {
      const scoreA = this.calculateAffinity(user, a.category);
      const scoreB = this.calculateAffinity(user, b.category);
      return scoreB - scoreA;
    });
  }
}
