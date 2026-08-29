// Enterprise OAuth 2.0 & OpenID Connect (OIDC) Server Core
import crypto from 'crypto';

export interface OAuthClientRegistration {
  clientId: string;
  clientSecretHash: string;
  redirectUris: string[];
  allowedGrantTypes: ('authorization_code' | 'client_credentials' | 'refresh_token')[];
  scopes: string[];
  tenantId: string;
}

export interface AuthorizationCodeRecord {
  code: string;
  clientId: string;
  userId: string;
  tenantId: string;
  redirectUri: string;
  scope: string;
  expiresAt: Date;
}

export class EnterpriseOAuthServer {
  private clients: Map<string, OAuthClientRegistration> = new Map();
  private authCodes: Map<string, AuthorizationCodeRecord> = new Map();

  public registerClient(client: OAuthClientRegistration): void {
    this.clients.set(client.clientId, client);
  }

  public generateAuthorizationCode(params: {
    clientId: string;
    userId: string;
    tenantId: string;
    redirectUri: string;
    scope: string;
  }): string {
    const client = this.clients.get(params.clientId);
    if (!client) throw new Error('Invalid client_id');
    if (!client.redirectUris.includes(params.redirectUri)) throw new Error('Redirect URI not whitelisted');

    const code = 'authcode_' + crypto.randomBytes(32).toString('hex');
    this.authCodes.set(code, {
      code,
      clientId: params.clientId,
      userId: params.userId,
      tenantId: params.tenantId,
      redirectUri: params.redirectUri,
      scope: params.scope,
      expiresAt: new Date(Date.now() + 10 * 60 * 1000) // 10 mins TTL
    });

    return code;
  }

  public exchangeCodeForTokens(code: string, clientId: string, clientSecret: string): {
    accessToken: string;
    refreshToken: string;
    expiresIn: number;
    tokenType: 'Bearer';
    scope: string;
  } {
    const codeRecord = this.authCodes.get(code);
    if (!codeRecord) throw new Error('Invalid or expired authorization code');
    if (new Date() > codeRecord.expiresAt) {
      this.authCodes.delete(code);
      throw new Error('Authorization code has expired');
    }

    const client = this.clients.get(clientId);
    if (!client) throw new Error('Invalid client credentials');

    this.authCodes.delete(code); // One-time use

    const accessToken = 'aat_' + crypto.randomBytes(48).toString('base64url');
    const refreshToken = 'art_' + crypto.randomBytes(48).toString('base64url');

    return {
      accessToken,
      refreshToken,
      expiresIn: 3600,
      tokenType: 'Bearer',
      scope: codeRecord.scope
    };
  }
}
