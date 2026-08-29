// Enterprise Web Application Firewall (WAF) Request Sanitizer
export class WafSanitizer {
  private static xssPatterns = [
    /<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi,
    /javascript:/gi,
    /onerror\s*=/gi,
    /onload\s*=/gi
  ];

  private static sqlInjectionPatterns = [
    /(\b(SELECT|INSERT|UPDATE|DELETE|DROP|UNION|ALTER|CREATE|TRUNCATE)\b.*\b(FROM|INTO|TABLE|DATABASE|WHERE)\b)/i,
    /--\s*$/m,
    /\/\*.*\*\//
  ];

  public static inspectPayload(payload: any): { isSafe: boolean; detectedThreats: string[] } {
    const serialized = typeof payload === 'string' ? payload : JSON.stringify(payload);
    const threats: string[] = [];

    for (const pat of this.xssPatterns) {
      if (pat.test(serialized)) {
        threats.push('XSS_ATTACK_VECTOR_DETECTED');
        break;
      }
    }

    for (const pat of this.sqlInjectionPatterns) {
      if (pat.test(serialized)) {
        threats.push('SQL_INJECTION_PATTERN_DETECTED');
        break;
      }
    }

    return {
      isSafe: threats.length === 0,
      detectedThreats: threats
    };
  }
}
