import { SecurityService } from '../apps/business-service/src/modules/security/security.service';

describe('Enterprise Suite: Security', () => {
  let s: SecurityService;

  beforeEach(() => {
    s = new SecurityService();
  });

  it('should test triageIncident', async () => {
    const res = await s.triageIncident({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test blockIpAddress', async () => {
    const res = await s.blockIpAddress({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test rotateCompromisedKey', async () => {
    const res = await s.rotateCompromisedKey({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test enforceTenantMfa', async () => {
    const res = await s.enforceTenantMfa({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test triggerThreatScan', async () => {
    const res = await s.triggerThreatScan({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test isolateTenantSession', async () => {
    const res = await s.isolateTenantSession({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test generateSoc2Report', async () => {
    const res = await s.generateSoc2Report({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test renewSslCertificate', async () => {
    const res = await s.renewSslCertificate({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test evaluateRiskScore', async () => {
    const res = await s.evaluateRiskScore({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test exportSiemSyslog', async () => {
    const res = await s.exportSiemSyslog({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should list SecurityIncident', async () => {
    const res = await s.fetchSecurityIncidentList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list ThreatAlert', async () => {
    const res = await s.fetchThreatAlertList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list VulnerabilityScan', async () => {
    const res = await s.fetchVulnerabilityScanList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list FirewallRule', async () => {
    const res = await s.fetchFirewallRuleList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list IpAccessList', async () => {
    const res = await s.fetchIpAccessListList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list ApiKeyRotation', async () => {
    const res = await s.fetchApiKeyRotationList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list MfaEnforcement', async () => {
    const res = await s.fetchMfaEnforcementList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list CertificateStore', async () => {
    const res = await s.fetchCertificateStoreList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list SessionTrace', async () => {
    const res = await s.fetchSessionTraceList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list AnomalyEvent', async () => {
    const res = await s.fetchAnomalyEventList();
    expect(Array.isArray(res.items)).toBe(true);
  });

});
