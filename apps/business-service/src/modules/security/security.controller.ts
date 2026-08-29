import { Request, Response } from 'express';
import { SecurityService } from './security.service';

const service = new SecurityService();

export async function executeTriageIncident(req: Request, res: Response) {
  try {
    const result = await service.triageIncident(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeBlockIpAddress(req: Request, res: Response) {
  try {
    const result = await service.blockIpAddress(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeRotateCompromisedKey(req: Request, res: Response) {
  try {
    const result = await service.rotateCompromisedKey(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeEnforceTenantMfa(req: Request, res: Response) {
  try {
    const result = await service.enforceTenantMfa(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeTriggerThreatScan(req: Request, res: Response) {
  try {
    const result = await service.triggerThreatScan(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeIsolateTenantSession(req: Request, res: Response) {
  try {
    const result = await service.isolateTenantSession(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeGenerateSoc2Report(req: Request, res: Response) {
  try {
    const result = await service.generateSoc2Report(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeRenewSslCertificate(req: Request, res: Response) {
  try {
    const result = await service.renewSslCertificate(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeEvaluateRiskScore(req: Request, res: Response) {
  try {
    const result = await service.evaluateRiskScore(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeExportSiemSyslog(req: Request, res: Response) {
  try {
    const result = await service.exportSiemSyslog(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllSecurityIncidents(req: Request, res: Response) {
  try {
    const result = await service.fetchSecurityIncidentList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleSecurityIncident(req: Request, res: Response) {
  try {
    const result = await service.fetchSecurityIncidentById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postSecurityIncident(req: Request, res: Response) {
  try {
    const result = await service.saveSecurityIncident(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putSecurityIncident(req: Request, res: Response) {
  try {
    const result = await service.modifySecurityIncident(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroySecurityIncident(req: Request, res: Response) {
  try {
    await service.purgeSecurityIncident(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllThreatAlerts(req: Request, res: Response) {
  try {
    const result = await service.fetchThreatAlertList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleThreatAlert(req: Request, res: Response) {
  try {
    const result = await service.fetchThreatAlertById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postThreatAlert(req: Request, res: Response) {
  try {
    const result = await service.saveThreatAlert(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putThreatAlert(req: Request, res: Response) {
  try {
    const result = await service.modifyThreatAlert(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyThreatAlert(req: Request, res: Response) {
  try {
    await service.purgeThreatAlert(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllVulnerabilityScans(req: Request, res: Response) {
  try {
    const result = await service.fetchVulnerabilityScanList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleVulnerabilityScan(req: Request, res: Response) {
  try {
    const result = await service.fetchVulnerabilityScanById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postVulnerabilityScan(req: Request, res: Response) {
  try {
    const result = await service.saveVulnerabilityScan(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putVulnerabilityScan(req: Request, res: Response) {
  try {
    const result = await service.modifyVulnerabilityScan(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyVulnerabilityScan(req: Request, res: Response) {
  try {
    await service.purgeVulnerabilityScan(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllFirewallRules(req: Request, res: Response) {
  try {
    const result = await service.fetchFirewallRuleList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleFirewallRule(req: Request, res: Response) {
  try {
    const result = await service.fetchFirewallRuleById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postFirewallRule(req: Request, res: Response) {
  try {
    const result = await service.saveFirewallRule(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putFirewallRule(req: Request, res: Response) {
  try {
    const result = await service.modifyFirewallRule(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyFirewallRule(req: Request, res: Response) {
  try {
    await service.purgeFirewallRule(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllIpAccessLists(req: Request, res: Response) {
  try {
    const result = await service.fetchIpAccessListList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleIpAccessList(req: Request, res: Response) {
  try {
    const result = await service.fetchIpAccessListById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postIpAccessList(req: Request, res: Response) {
  try {
    const result = await service.saveIpAccessList(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putIpAccessList(req: Request, res: Response) {
  try {
    const result = await service.modifyIpAccessList(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyIpAccessList(req: Request, res: Response) {
  try {
    await service.purgeIpAccessList(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllApiKeyRotations(req: Request, res: Response) {
  try {
    const result = await service.fetchApiKeyRotationList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleApiKeyRotation(req: Request, res: Response) {
  try {
    const result = await service.fetchApiKeyRotationById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postApiKeyRotation(req: Request, res: Response) {
  try {
    const result = await service.saveApiKeyRotation(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putApiKeyRotation(req: Request, res: Response) {
  try {
    const result = await service.modifyApiKeyRotation(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyApiKeyRotation(req: Request, res: Response) {
  try {
    await service.purgeApiKeyRotation(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllMfaEnforcements(req: Request, res: Response) {
  try {
    const result = await service.fetchMfaEnforcementList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleMfaEnforcement(req: Request, res: Response) {
  try {
    const result = await service.fetchMfaEnforcementById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postMfaEnforcement(req: Request, res: Response) {
  try {
    const result = await service.saveMfaEnforcement(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putMfaEnforcement(req: Request, res: Response) {
  try {
    const result = await service.modifyMfaEnforcement(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyMfaEnforcement(req: Request, res: Response) {
  try {
    await service.purgeMfaEnforcement(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllCertificateStores(req: Request, res: Response) {
  try {
    const result = await service.fetchCertificateStoreList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleCertificateStore(req: Request, res: Response) {
  try {
    const result = await service.fetchCertificateStoreById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postCertificateStore(req: Request, res: Response) {
  try {
    const result = await service.saveCertificateStore(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putCertificateStore(req: Request, res: Response) {
  try {
    const result = await service.modifyCertificateStore(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyCertificateStore(req: Request, res: Response) {
  try {
    await service.purgeCertificateStore(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllSessionTraces(req: Request, res: Response) {
  try {
    const result = await service.fetchSessionTraceList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleSessionTrace(req: Request, res: Response) {
  try {
    const result = await service.fetchSessionTraceById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postSessionTrace(req: Request, res: Response) {
  try {
    const result = await service.saveSessionTrace(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putSessionTrace(req: Request, res: Response) {
  try {
    const result = await service.modifySessionTrace(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroySessionTrace(req: Request, res: Response) {
  try {
    await service.purgeSessionTrace(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllAnomalyEvents(req: Request, res: Response) {
  try {
    const result = await service.fetchAnomalyEventList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleAnomalyEvent(req: Request, res: Response) {
  try {
    const result = await service.fetchAnomalyEventById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postAnomalyEvent(req: Request, res: Response) {
  try {
    const result = await service.saveAnomalyEvent(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putAnomalyEvent(req: Request, res: Response) {
  try {
    const result = await service.modifyAnomalyEvent(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyAnomalyEvent(req: Request, res: Response) {
  try {
    await service.purgeAnomalyEvent(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

