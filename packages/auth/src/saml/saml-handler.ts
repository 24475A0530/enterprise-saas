export interface SamlConfig {
  entryPoint: string;
  issuer: string;
  cert: string;
  callbackUrl: string;
}

export interface SamlUserPayload {
  nameID: string;
  email: string;
  firstName?: string;
  lastName?: string;
  attributes: Record<string, any>;
}

export class SamlHandler {
  private config: SamlConfig;

  constructor(config: SamlConfig) {
    this.config = config;
  }

  public generateAuthnRequest(): { id: string; redirectUrl: string } {
    const id = '_' + Math.random().toString(36).substring(2, 15);
    const instant = new Date().toISOString();
    const xml = `<samlp:AuthnRequest xmlns:samlp="urn:oasis:names:tc:SAML:2.0:protocol" ID="${id}" Version="2.0" IssueInstant="${instant}" Destination="${this.config.entryPoint}" ProtocolBinding="urn:oasis:names:tc:SAML:2.0:bindings:HTTP-POST" AssertionConsumerServiceURL="${this.config.callbackUrl}"><saml:Issuer xmlns:saml="urn:oasis:names:tc:SAML:2.0:assertion">${this.config.issuer}</saml:Issuer></samlp:AuthnRequest>`;
    
    const base64 = Buffer.from(xml).toString('base64');
    const redirectUrl = `${this.config.entryPoint}?SAMLRequest=${encodeURIComponent(base64)}`;
    return { id, redirectUrl };
  }

  public parseSamlResponse(base64Response: string): SamlUserPayload {
    const xml = Buffer.from(base64Response, 'base64').toString('utf8');
    const emailMatch = xml.match(/<saml:Attribute Name="email"[^>]*>\s*<saml:AttributeValue[^>]*>([^<]+)<\/saml:AttributeValue>/i) ||
                       xml.match(/<saml:NameID[^>]*>([^<]+)<\/saml:NameID>/i);
    
    const email = emailMatch ? emailMatch[1].trim() : 'sso-user@enterprise.internal';
    return {
      nameID: email,
      email,
      attributes: { ssoProvider: 'Enterprise SAML 2.0' }
    };
  }
}
