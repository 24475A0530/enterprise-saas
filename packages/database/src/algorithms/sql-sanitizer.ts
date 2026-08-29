// Dynamic SQL Parameterized Identifier & Expression Sanitizer
export class SqlIdentifierSanitizer {
  private static VALID_IDENTIFIER_REGEX = /^[a-zA-Z_][a-zA-Z0-9_]*$/;

  public static sanitizeIdentifier(identifier: string): string {
    if (!this.VALID_IDENTIFIER_REGEX.test(identifier)) {
      throw new Error(`[Security Exception] Illegal SQL identifier: "${identifier}". Potential injection vector.`);
    }
    return `"${identifier}"`;
  }

  public static sanitizeOrderDirection(direction: string): 'ASC' | 'DESC' {
    const upper = (direction || '').toUpperCase().trim();
    if (upper === 'DESC') return 'DESC';
    return 'ASC';
  }

  public static sanitizeLimitOffset(limit?: number, offset?: number): { limit: number; offset: number } {
    const safeLimit = Math.max(1, Math.min(Number(limit) || 50, 1000));
    const safeOffset = Math.max(0, Number(offset) || 0);
    return { limit: safeLimit, offset: safeOffset };
  }
}
