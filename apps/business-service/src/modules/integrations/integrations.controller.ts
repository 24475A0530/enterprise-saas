import { Request, Response } from 'express';
import { IntegrationsService } from './integrations.service';

const service = new IntegrationsService();

export async function handleDispatchWebhook(req: Request, res: Response) {
  try {
    const result = await service.dispatchWebhook(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleVerifySignature(req: Request, res: Response) {
  try {
    const result = await service.verifySignature(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleRotateApiKey(req: Request, res: Response) {
  try {
    const result = await service.rotateApiKey(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleSyncExternalEntity(req: Request, res: Response) {
  try {
    const result = await service.syncExternalEntity(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleTestConnectionHealth(req: Request, res: Response) {
  try {
    const result = await service.testConnectionHealth(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleRefreshOAuthTokens(req: Request, res: Response) {
  try {
    const result = await service.refreshOAuthTokens(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleReplayFailedDeliveries(req: Request, res: Response) {
  try {
    const result = await service.replayFailedDeliveries(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleTransformPayloadWithMapping(req: Request, res: Response) {
  try {
    const result = await service.transformPayloadWithMapping(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleRateLimitIngress(req: Request, res: Response) {
  try {
    const result = await service.rateLimitIngress(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleRevokeAllCredentials(req: Request, res: Response) {
  try {
    const result = await service.revokeAllCredentials(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listConnections(req: Request, res: Response) {
  try {
    const result = await service.getConnectionList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getConnection(req: Request, res: Response) {
  try {
    const result = await service.getConnectionDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createConnection(req: Request, res: Response) {
  try {
    const result = await service.createConnectionRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateConnection(req: Request, res: Response) {
  try {
    const result = await service.updateConnectionRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteConnection(req: Request, res: Response) {
  try {
    await service.deleteConnectionRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listWebhookEndpoints(req: Request, res: Response) {
  try {
    const result = await service.getWebhookEndpointList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getWebhookEndpoint(req: Request, res: Response) {
  try {
    const result = await service.getWebhookEndpointDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createWebhookEndpoint(req: Request, res: Response) {
  try {
    const result = await service.createWebhookEndpointRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateWebhookEndpoint(req: Request, res: Response) {
  try {
    const result = await service.updateWebhookEndpointRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteWebhookEndpoint(req: Request, res: Response) {
  try {
    await service.deleteWebhookEndpointRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listApiKeys(req: Request, res: Response) {
  try {
    const result = await service.getApiKeyList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getApiKey(req: Request, res: Response) {
  try {
    const result = await service.getApiKeyDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createApiKey(req: Request, res: Response) {
  try {
    const result = await service.createApiKeyRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateApiKey(req: Request, res: Response) {
  try {
    const result = await service.updateApiKeyRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteApiKey(req: Request, res: Response) {
  try {
    await service.deleteApiKeyRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listEventSubscriptions(req: Request, res: Response) {
  try {
    const result = await service.getEventSubscriptionList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getEventSubscription(req: Request, res: Response) {
  try {
    const result = await service.getEventSubscriptionDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createEventSubscription(req: Request, res: Response) {
  try {
    const result = await service.createEventSubscriptionRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateEventSubscription(req: Request, res: Response) {
  try {
    const result = await service.updateEventSubscriptionRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteEventSubscription(req: Request, res: Response) {
  try {
    await service.deleteEventSubscriptionRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listOAuthTokens(req: Request, res: Response) {
  try {
    const result = await service.getOAuthTokenList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getOAuthToken(req: Request, res: Response) {
  try {
    const result = await service.getOAuthTokenDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createOAuthToken(req: Request, res: Response) {
  try {
    const result = await service.createOAuthTokenRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateOAuthToken(req: Request, res: Response) {
  try {
    const result = await service.updateOAuthTokenRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteOAuthToken(req: Request, res: Response) {
  try {
    await service.deleteOAuthTokenRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listSyncJobs(req: Request, res: Response) {
  try {
    const result = await service.getSyncJobList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getSyncJob(req: Request, res: Response) {
  try {
    const result = await service.getSyncJobDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createSyncJob(req: Request, res: Response) {
  try {
    const result = await service.createSyncJobRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateSyncJob(req: Request, res: Response) {
  try {
    const result = await service.updateSyncJobRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteSyncJob(req: Request, res: Response) {
  try {
    await service.deleteSyncJobRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listDataMappings(req: Request, res: Response) {
  try {
    const result = await service.getDataMappingList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getDataMapping(req: Request, res: Response) {
  try {
    const result = await service.getDataMappingDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createDataMapping(req: Request, res: Response) {
  try {
    const result = await service.createDataMappingRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateDataMapping(req: Request, res: Response) {
  try {
    const result = await service.updateDataMappingRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteDataMapping(req: Request, res: Response) {
  try {
    await service.deleteDataMappingRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listApiRateQuotas(req: Request, res: Response) {
  try {
    const result = await service.getApiRateQuotaList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getApiRateQuota(req: Request, res: Response) {
  try {
    const result = await service.getApiRateQuotaDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createApiRateQuota(req: Request, res: Response) {
  try {
    const result = await service.createApiRateQuotaRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateApiRateQuota(req: Request, res: Response) {
  try {
    const result = await service.updateApiRateQuotaRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteApiRateQuota(req: Request, res: Response) {
  try {
    await service.deleteApiRateQuotaRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listExternalCredentials(req: Request, res: Response) {
  try {
    const result = await service.getExternalCredentialList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getExternalCredential(req: Request, res: Response) {
  try {
    const result = await service.getExternalCredentialDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createExternalCredential(req: Request, res: Response) {
  try {
    const result = await service.createExternalCredentialRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateExternalCredential(req: Request, res: Response) {
  try {
    const result = await service.updateExternalCredentialRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteExternalCredential(req: Request, res: Response) {
  try {
    await service.deleteExternalCredentialRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listPartnerApps(req: Request, res: Response) {
  try {
    const result = await service.getPartnerAppList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getPartnerApp(req: Request, res: Response) {
  try {
    const result = await service.getPartnerAppDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createPartnerApp(req: Request, res: Response) {
  try {
    const result = await service.createPartnerAppRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updatePartnerApp(req: Request, res: Response) {
  try {
    const result = await service.updatePartnerAppRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deletePartnerApp(req: Request, res: Response) {
  try {
    await service.deletePartnerAppRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

