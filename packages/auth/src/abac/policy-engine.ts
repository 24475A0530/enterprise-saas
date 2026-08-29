import { AbacContext, AbacPolicyRule, PolicyEffect } from '../types';

export class AbacPolicyEngine {
  private rules: AbacPolicyRule[] = [];

  constructor(initialRules: AbacPolicyRule[] = []) {
    this.rules = initialRules;
  }

  public registerRule(rule: AbacPolicyRule): void {
    this.rules.push(rule);
  }

  public evaluate(context: AbacContext): { allowed: boolean; matchingRule?: AbacPolicyRule; reason?: string } {
    if (context.user.isSuperAdmin) {
      return { allowed: true, reason: 'SuperAdmin bypass rule' };
    }

    // Default deny
    let allowed = false;
    let matchingRule: AbacPolicyRule | undefined;

    for (const rule of this.rules) {
      try {
        const matchSubject = rule.subjectCondition(context.user);
        const matchResource = rule.resourceCondition(context.resource);
        const matchAction = rule.actionCondition(context.action);
        const matchEnv = rule.environmentCondition ? rule.environmentCondition(context.environment) : true;

        if (matchSubject && matchResource && matchAction && matchEnv) {
          matchingRule = rule;
          if (rule.effect === 'DENY') {
            return { allowed: false, matchingRule: rule, reason: `Explicit DENY rule: ${rule.name}` };
          }
          if (rule.effect === 'ALLOW') {
            allowed = true;
          }
        }
      } catch (err: any) {
        console.error(`[ABAC Policy Engine] Evaluation error in rule ${rule.id}:`, err);
      }
    }

    return {
      allowed,
      matchingRule,
      reason: allowed ? 'Granted by policy rules' : 'No matching ALLOW policy rule found (Default Deny)'
    };
  }
}
