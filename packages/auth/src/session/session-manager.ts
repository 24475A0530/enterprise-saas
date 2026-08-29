// Enterprise Distributed Session State & Token Revocation Manager
import crypto from 'crypto';
import { AuthSession, UserIdentity } from '../types';

export interface SessionStoreAdapter {
  get(sessionId: string): Promise<AuthSession | null>;
  set(session: AuthSession): Promise<void>;
  destroy(sessionId: string): Promise<void>;
  destroyAllForUser(userId: string): Promise<void>;
}

export class InMemorySessionStore implements SessionStoreAdapter {
  private sessions: Map<string, AuthSession> = new Map();

  async get(sessionId: string): Promise<AuthSession | null> {
    const session = this.sessions.get(sessionId);
    if (!session) return null;
    if (new Date() > session.expiresAt) {
      this.sessions.delete(sessionId);
      return null;
    }
    return session;
  }

  async set(session: AuthSession): Promise<void> {
    this.sessions.set(session.id, session);
  }

  async destroy(sessionId: string): Promise<void> {
    this.sessions.delete(sessionId);
  }

  async destroyAllForUser(userId: string): Promise<void> {
    for (const [id, s] of this.sessions.entries()) {
      if (s.userId === userId) {
        this.sessions.delete(id);
      }
    }
  }
}

export class EnterpriseSessionManager {
  private store: SessionStoreAdapter;
  private sessionTtlHours: number;

  constructor(store: SessionStoreAdapter = new InMemorySessionStore(), sessionTtlHours: number = 72) {
    this.store = store;
    this.sessionTtlHours = sessionTtlHours;
  }

  public async createSession(user: UserIdentity, meta: { ip?: string; userAgent?: string }): Promise<AuthSession> {
    const sessionId = 'sess_' + crypto.randomBytes(32).toString('hex');
    const token = 'tok_' + crypto.randomBytes(48).toString('base64url');
    const refreshToken = 'rtok_' + crypto.randomBytes(48).toString('base64url');
    const expiresAt = new Date(Date.now() + this.sessionTtlHours * 60 * 60 * 1000);

    const session: AuthSession = {
      id: sessionId,
      userId: user.id,
      token,
      refreshToken,
      expiresAt,
      ipAddress: meta.ip,
      userAgent: meta.userAgent
    };

    await this.store.set(session);
    return session;
  }

  public async validateSession(sessionId: string): Promise<AuthSession | null> {
    return this.store.get(sessionId);
  }

  public async revokeSession(sessionId: string): Promise<void> {
    await this.store.destroy(sessionId);
  }

  public async revokeAllUserSessions(userId: string): Promise<void> {
    await this.store.destroyAllForUser(userId);
  }
}
