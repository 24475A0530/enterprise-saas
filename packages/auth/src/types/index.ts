export interface UserIdentity {
  id: string;
  tenantId: string;
  email: string;
  firstName: string;
  lastName: string;
  avatarUrl?: string;
  role: string;
  permissions: string[];
  isSuperAdmin?: boolean;
  metadata?: Record<string, any>;
}

export interface AuthSession {
  id: string;
  userId: string;
  token: string;
  refreshToken: string;
  expiresAt: Date;
  ipAddress?: string;
  userAgent?: string;
  deviceFingerprint?: string;
}

export interface AbacContext {
  user: UserIdentity;
  resource: {
    type: string;
    id?: string;
    ownerId?: string;
    tenantId: string;
    attributes?: Record<string, any>;
  };
  action: string;
  environment: {
    ipAddress?: string;
    timestamp: Date;
    dayOfWeek?: number;
    hourOfDay?: number;
  };
}

export type PolicyEffect = 'ALLOW' | 'DENY';

export interface AbacPolicyRule {
  id: string;
  name: string;
  description?: string;
  effect: PolicyEffect;
  subjectCondition: (user: UserIdentity) => boolean;
  resourceCondition: (resource: any) => boolean;
  actionCondition: (action: string) => boolean;
  environmentCondition?: (env: any) => boolean;
}
