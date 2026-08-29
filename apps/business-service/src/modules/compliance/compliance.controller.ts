import { Request, Response } from 'express';
import { ComplianceService } from './compliance.service';

const service = new ComplianceService();

export async function handleExportSiemBundle(req: Request, res: Response) {
  try {
    const result = await service.exportSiemBundle(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleProcessErasureRequest(req: Request, res: Response) {
  try {
    const result = await service.processErasureRequest(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleVerifyLogIntegrity(req: Request, res: Response) {
  try {
    const result = await service.verifyLogIntegrity(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleTriggerAnomalyAlert(req: Request, res: Response) {
  try {
    const result = await service.triggerAnomalyAlert(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleScheduleAuditSnapshot(req: Request, res: Response) {
  try {
    const result = await service.scheduleAuditSnapshot(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleEnforceRetentionSchedule(req: Request, res: Response) {
  try {
    const result = await service.enforceRetentionSchedule(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleReviewPrivilegedAccess(req: Request, res: Response) {
  try {
    const result = await service.reviewPrivilegedAccess(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleGenerateSoc2Evidence(req: Request, res: Response) {
  try {
    const result = await service.generateSoc2Evidence(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleMaskPiiData(req: Request, res: Response) {
  try {
    const result = await service.maskPiiData(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleLockAuditTrail(req: Request, res: Response) {
  try {
    const result = await service.lockAuditTrail(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listAuditLogs(req: Request, res: Response) {
  try {
    const result = await service.getAuditLogList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getAuditLog(req: Request, res: Response) {
  try {
    const result = await service.getAuditLogDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createAuditLog(req: Request, res: Response) {
  try {
    const result = await service.createAuditLogRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateAuditLog(req: Request, res: Response) {
  try {
    const result = await service.updateAuditLogRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteAuditLog(req: Request, res: Response) {
  try {
    await service.deleteAuditLogRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listRetentionPolicys(req: Request, res: Response) {
  try {
    const result = await service.getRetentionPolicyList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getRetentionPolicy(req: Request, res: Response) {
  try {
    const result = await service.getRetentionPolicyDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createRetentionPolicy(req: Request, res: Response) {
  try {
    const result = await service.createRetentionPolicyRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateRetentionPolicy(req: Request, res: Response) {
  try {
    const result = await service.updateRetentionPolicyRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteRetentionPolicy(req: Request, res: Response) {
  try {
    await service.deleteRetentionPolicyRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listGdprRequests(req: Request, res: Response) {
  try {
    const result = await service.getGdprRequestList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getGdprRequest(req: Request, res: Response) {
  try {
    const result = await service.getGdprRequestDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createGdprRequest(req: Request, res: Response) {
  try {
    const result = await service.createGdprRequestRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateGdprRequest(req: Request, res: Response) {
  try {
    const result = await service.updateGdprRequestRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteGdprRequest(req: Request, res: Response) {
  try {
    await service.deleteGdprRequestRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listSiemExports(req: Request, res: Response) {
  try {
    const result = await service.getSiemExportList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getSiemExport(req: Request, res: Response) {
  try {
    const result = await service.getSiemExportDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createSiemExport(req: Request, res: Response) {
  try {
    const result = await service.createSiemExportRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateSiemExport(req: Request, res: Response) {
  try {
    const result = await service.updateSiemExportRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteSiemExport(req: Request, res: Response) {
  try {
    await service.deleteSiemExportRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listSecurityEvents(req: Request, res: Response) {
  try {
    const result = await service.getSecurityEventList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getSecurityEvent(req: Request, res: Response) {
  try {
    const result = await service.getSecurityEventDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createSecurityEvent(req: Request, res: Response) {
  try {
    const result = await service.createSecurityEventRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateSecurityEvent(req: Request, res: Response) {
  try {
    const result = await service.updateSecurityEventRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteSecurityEvent(req: Request, res: Response) {
  try {
    await service.deleteSecurityEventRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listAccessReviews(req: Request, res: Response) {
  try {
    const result = await service.getAccessReviewList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getAccessReview(req: Request, res: Response) {
  try {
    const result = await service.getAccessReviewDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createAccessReview(req: Request, res: Response) {
  try {
    const result = await service.createAccessReviewRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateAccessReview(req: Request, res: Response) {
  try {
    const result = await service.updateAccessReviewRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteAccessReview(req: Request, res: Response) {
  try {
    await service.deleteAccessReviewRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listDataClassifications(req: Request, res: Response) {
  try {
    const result = await service.getDataClassificationList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getDataClassification(req: Request, res: Response) {
  try {
    const result = await service.getDataClassificationDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createDataClassification(req: Request, res: Response) {
  try {
    const result = await service.createDataClassificationRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateDataClassification(req: Request, res: Response) {
  try {
    const result = await service.updateDataClassificationRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteDataClassification(req: Request, res: Response) {
  try {
    await service.deleteDataClassificationRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listConsentLogs(req: Request, res: Response) {
  try {
    const result = await service.getConsentLogList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getConsentLog(req: Request, res: Response) {
  try {
    const result = await service.getConsentLogDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createConsentLog(req: Request, res: Response) {
  try {
    const result = await service.createConsentLogRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateConsentLog(req: Request, res: Response) {
  try {
    const result = await service.updateConsentLogRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteConsentLog(req: Request, res: Response) {
  try {
    await service.deleteConsentLogRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listVendorAssessments(req: Request, res: Response) {
  try {
    const result = await service.getVendorAssessmentList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getVendorAssessment(req: Request, res: Response) {
  try {
    const result = await service.getVendorAssessmentDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createVendorAssessment(req: Request, res: Response) {
  try {
    const result = await service.createVendorAssessmentRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateVendorAssessment(req: Request, res: Response) {
  try {
    const result = await service.updateVendorAssessmentRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteVendorAssessment(req: Request, res: Response) {
  try {
    await service.deleteVendorAssessmentRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listVulnerabilityReports(req: Request, res: Response) {
  try {
    const result = await service.getVulnerabilityReportList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getVulnerabilityReport(req: Request, res: Response) {
  try {
    const result = await service.getVulnerabilityReportDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createVulnerabilityReport(req: Request, res: Response) {
  try {
    const result = await service.createVulnerabilityReportRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateVulnerabilityReport(req: Request, res: Response) {
  try {
    const result = await service.updateVulnerabilityReportRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteVulnerabilityReport(req: Request, res: Response) {
  try {
    await service.deleteVulnerabilityReportRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

