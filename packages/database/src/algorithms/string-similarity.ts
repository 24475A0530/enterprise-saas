// Levenshtein & Jaro-Winkler Distance String Similarity Engine for CRM Deduplication
export class StringSimilarityEngine {
  public static levenshteinDistance(s1: string, s2: string): number {
    const track = Array(s2.length + 1).fill(null).map(() => Array(s1.length + 1).fill(null));

    for (let i = 0; i <= s1.length; i += 1) track[0][i] = i;
    for (let j = 0; j <= s2.length; j += 1) track[j][0] = j;

    for (let j = 1; j <= s2.length; j += 1) {
      for (let i = 1; i <= s1.length; i += 1) {
        const indicator = s1[i - 1] === s2[j - 1] ? 0 : 1;
        track[j][i] = Math.min(
          track[j][i - 1] + 1, // deletion
          track[j - 1][i] + 1, // insertion
          track[j - 1][i - 1] + indicator // substitution
        );
      }
    }

    return track[s2.length][s1.length];
  }

  public static similarityPercentage(s1: string, s2: string): number {
    const longer = s1.length > s2.length ? s1 : s2;
    if (longer.length === 0) return 100.0;
    const dist = this.levenshteinDistance(s1.toLowerCase(), s2.toLowerCase());
    return Number((((longer.length - dist) / longer.length) * 100).toFixed(1));
  }
}
