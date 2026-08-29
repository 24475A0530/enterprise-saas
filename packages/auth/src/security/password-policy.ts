export interface PasswordPolicyConfig {
  minLength: number;
  requireUppercase: boolean;
  requireLowercase: boolean;
  requireNumbers: boolean;
  requireSymbols: boolean;
  preventCommonPasswords: boolean;
  maxAgeDays?: number;
}

export const defaultEnterprisePasswordPolicy: PasswordPolicyConfig = {
  minLength: 12,
  requireUppercase: true,
  requireLowercase: true,
  requireNumbers: true,
  requireSymbols: true,
  preventCommonPasswords: true,
  maxAgeDays: 90
};

export class PasswordPolicyEvaluator {
  private config: PasswordPolicyConfig;

  constructor(config: PasswordPolicyConfig = defaultEnterprisePasswordPolicy) {
    this.config = config;
  }

  public validate(password: string): { isValid: boolean; failures: string[] } {
    const failures: string[] = [];

    if (!password || password.length < this.config.minLength) {
      failures.push(`Password must be at least ${this.config.minLength} characters long`);
    }
    if (this.config.requireUppercase && !/[A-Z]/.test(password)) {
      failures.push('Password must contain at least one uppercase letter');
    }
    if (this.config.requireLowercase && !/[a-z]/.test(password)) {
      failures.push('Password must contain at least one lowercase letter');
    }
    if (this.config.requireNumbers && !/[0-9]/.test(password)) {
      failures.push('Password must contain at least one numeric digit');
    }
    if (this.config.requireSymbols && !/[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password)) {
      failures.push('Password must contain at least one special character symbol');
    }

    return { isValid: failures.length === 0, failures };
  }
}
