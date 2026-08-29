const fs = require('fs');
const path = require('path');
const { writeFile } = require('../build-massive-codebase');

console.log('[Generating Domain Events and Advanced Security Layer]');

const allDomains = [
  'crm', 'projects', 'hrms', 'workflows', 'analytics', 'inventory',
  'helpdesk', 'billing', 'compliance', 'integrations', 'finance',
  'orders', 'documents', 'logistics', 'procurement', 'ats', 'security', 'bpmn'
];

for (const d of allDomains) {
  const dPascal = d.charAt(0).toUpperCase() + d.slice(1);
  const eventsTs = "// ==============================================================================\n" +
    "// ENTERPRISE DOMAIN EVENT DEFINITIONS & DISPATCHER: " + dPascal.toUpperCase() + "\n" +
    "// ==============================================================================\n\n" +
    "import { logger } from '@enterprise/logger-telemetry';\n\n" +
    "export interface " + dPascal + "BaseEvent {\n" +
    "  eventId: string;\n" +
    "  eventType: string;\n" +
    "  aggregateId: string;\n" +
    "  tenantId: string;\n" +
    "  occurredAt: Date;\n" +
    "  actorId?: string;\n" +
    "  payload: Record<string, any>;\n" +
    "}\n\n" +
    "export class " + dPascal + "EventDispatcher {\n" +
    "  private static subscribers: Map<string, Array<(event: " + dPascal + "BaseEvent) => Promise<void>>> = new Map();\n\n" +
    "  public static subscribe(eventType: string, handler: (event: " + dPascal + "BaseEvent) => Promise<void>): void {\n" +
    "    if (!this.subscribers.has(eventType)) {\n" +
    "      this.subscribers.set(eventType, []);\n" +
    "    }\n" +
    "    this.subscribers.get(eventType)!.push(handler);\n" +
    "  }\n\n" +
    "  public static async publish(event: " + dPascal + "BaseEvent): Promise<void> {\n" +
    "    logger.info('[" + dPascal + "EventDispatcher] Emitting domain event: ' + event.eventType, {\n" +
    "      eventId: event.eventId,\n" +
    "      tenantId: event.tenantId,\n" +
    "      aggregateId: event.aggregateId\n" +
    "    });\n\n" +
    "    const handlers = this.subscribers.get(event.eventType) || [];\n" +
    "    const wildcardHandlers = this.subscribers.get('*') || [];\n" +
    "    const allHandlers = [...handlers, ...wildcardHandlers];\n\n" +
    "    for (const handler of allHandlers) {\n" +
    "      try {\n" +
    "        await handler(event);\n" +
    "      } catch (err: any) {\n" +
    "        logger.error('[" + dPascal + "EventDispatcher] Subscriber handler failed for event ' + event.eventId, { error: err.message });\n" +
    "      }\n" +
    "    }\n" +
    "  }\n\n" +
    "  public static createEvent(eventType: string, aggregateId: string, tenantId: string, payload: Record<string, any>, actorId?: string): " + dPascal + "BaseEvent {\n" +
    "    return {\n" +
    "      eventId: 'evt_' + Date.now() + '_' + Math.random().toString(36).substring(7),\n" +
    "      eventType,\n" +
    "      aggregateId,\n" +
    "      tenantId,\n" +
    "      occurredAt: new Date(),\n" +
    "      actorId,\n" +
    "      payload\n" +
    "    };\n" +
    "  }\n" +
    "}\n";

  writeFile("apps/business-service/src/modules/" + d + "/" + d + ".events.ts", eventsTs);
}

// Advanced Security & Cryptographic Policies in packages/auth/src/security
const secFiles = {
  'packages/auth/src/security/password-policy.ts': `export interface PasswordPolicyConfig {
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
      failures.push(\`Password must be at least \${this.config.minLength} characters long\`);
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
    if (this.config.requireSymbols && !/[!@#$%^&*()_+\\-=\\[\\]{};':"\\\\|,.<>\\/?]/.test(password)) {
      failures.push('Password must contain at least one special character symbol');
    }

    return { isValid: failures.length === 0, failures };
  }
}
`,

  'packages/auth/src/security/rate-limiter-token-bucket.ts': `export interface TokenBucketOptions {
  capacity: number;
  refillRatePerSecond: number;
}

export class TokenBucketRateLimiter {
  private buckets: Map<string, { tokens: number; lastRefill: number }> = new Map();
  private capacity: number;
  private refillRate: number;

  constructor(options: TokenBucketOptions = { capacity: 100, refillRatePerSecond: 10 }) {
    this.capacity = options.capacity;
    this.refillRate = options.refillRatePerSecond;
  }

  public consume(key: string, tokensRequested: number = 1): { allowed: boolean; remainingTokens: number; resetTimeMs: number } {
    const now = Date.now();
    let bucket = this.buckets.get(key);

    if (!bucket) {
      bucket = { tokens: this.capacity, lastRefill: now };
      this.buckets.set(key, bucket);
    }

    // Calculate token replenishment
    const elapsedSeconds = (now - bucket.lastRefill) / 1000;
    bucket.tokens = Math.min(this.capacity, bucket.tokens + (elapsedSeconds * this.refillRate));
    bucket.lastRefill = now;

    if (bucket.tokens >= tokensRequested) {
      bucket.tokens -= tokensRequested;
      return { allowed: true, remainingTokens: Math.floor(bucket.tokens), resetTimeMs: 0 };
    }

    const deficit = tokensRequested - bucket.tokens;
    const waitTimeMs = Math.ceil((deficit / this.refillRate) * 1000);
    return { allowed: false, remainingTokens: 0, resetTimeMs: waitTimeMs };
  }
}
`,

  'packages/auth/src/security/ip-access-control.ts': `export class IpAccessControlService {
  private allowList: Set<string> = new Set();
  private blockList: Set<string> = new Set();

  public allowIp(ip: string): void {
    this.blockList.delete(ip);
    this.allowList.add(ip);
  }

  public blockIp(ip: string): void {
    this.allowList.delete(ip);
    this.blockList.add(ip);
  }

  public isIpAllowed(ip: string): boolean {
    if (this.blockList.has(ip)) return false;
    if (this.allowList.size > 0 && !this.allowList.has(ip)) return false;
    return true;
  }
}
`
};

for (const [f, c] of Object.entries(secFiles)) {
  writeFile(f, c);
}

console.log('[Events & Security] Done.');
