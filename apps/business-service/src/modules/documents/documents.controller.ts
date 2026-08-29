import { Request, Response } from 'express';
import { DocumentsService } from './documents.service';

const service = new DocumentsService();

export async function executeUploadDocument(req: Request, res: Response) {
  try {
    const result = await service.uploadDocument(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeCreateVersion(req: Request, res: Response) {
  try {
    const result = await service.createVersion(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeRequestSignature(req: Request, res: Response) {
  try {
    const result = await service.requestSignature(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeSignDocument(req: Request, res: Response) {
  try {
    const result = await service.signDocument(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeExtractOcrText(req: Request, res: Response) {
  try {
    const result = await service.extractOcrText(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeApplyWatermark(req: Request, res: Response) {
  try {
    const result = await service.applyWatermark(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeRevokeDocumentAccess(req: Request, res: Response) {
  try {
    const result = await service.revokeDocumentAccess(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeArchiveDocument(req: Request, res: Response) {
  try {
    const result = await service.archiveDocument(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeVerifySignatureCert(req: Request, res: Response) {
  try {
    const result = await service.verifySignatureCert(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeSearchDocumentCorpus(req: Request, res: Response) {
  try {
    const result = await service.searchDocumentCorpus(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllDocuments(req: Request, res: Response) {
  try {
    const result = await service.fetchDocumentList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleDocument(req: Request, res: Response) {
  try {
    const result = await service.fetchDocumentById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postDocument(req: Request, res: Response) {
  try {
    const result = await service.saveDocument(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putDocument(req: Request, res: Response) {
  try {
    const result = await service.modifyDocument(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyDocument(req: Request, res: Response) {
  try {
    await service.purgeDocument(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllFolders(req: Request, res: Response) {
  try {
    const result = await service.fetchFolderList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleFolder(req: Request, res: Response) {
  try {
    const result = await service.fetchFolderById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postFolder(req: Request, res: Response) {
  try {
    const result = await service.saveFolder(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putFolder(req: Request, res: Response) {
  try {
    const result = await service.modifyFolder(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyFolder(req: Request, res: Response) {
  try {
    await service.purgeFolder(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllDocumentVersions(req: Request, res: Response) {
  try {
    const result = await service.fetchDocumentVersionList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleDocumentVersion(req: Request, res: Response) {
  try {
    const result = await service.fetchDocumentVersionById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postDocumentVersion(req: Request, res: Response) {
  try {
    const result = await service.saveDocumentVersion(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putDocumentVersion(req: Request, res: Response) {
  try {
    const result = await service.modifyDocumentVersion(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyDocumentVersion(req: Request, res: Response) {
  try {
    await service.purgeDocumentVersion(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllDigitalSignatures(req: Request, res: Response) {
  try {
    const result = await service.fetchDigitalSignatureList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleDigitalSignature(req: Request, res: Response) {
  try {
    const result = await service.fetchDigitalSignatureById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postDigitalSignature(req: Request, res: Response) {
  try {
    const result = await service.saveDigitalSignature(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putDigitalSignature(req: Request, res: Response) {
  try {
    const result = await service.modifyDigitalSignature(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyDigitalSignature(req: Request, res: Response) {
  try {
    await service.purgeDigitalSignature(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllSignatureRecipients(req: Request, res: Response) {
  try {
    const result = await service.fetchSignatureRecipientList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleSignatureRecipient(req: Request, res: Response) {
  try {
    const result = await service.fetchSignatureRecipientById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postSignatureRecipient(req: Request, res: Response) {
  try {
    const result = await service.saveSignatureRecipient(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putSignatureRecipient(req: Request, res: Response) {
  try {
    const result = await service.modifySignatureRecipient(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroySignatureRecipient(req: Request, res: Response) {
  try {
    await service.purgeSignatureRecipient(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllDocumentTags(req: Request, res: Response) {
  try {
    const result = await service.fetchDocumentTagList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleDocumentTag(req: Request, res: Response) {
  try {
    const result = await service.fetchDocumentTagById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postDocumentTag(req: Request, res: Response) {
  try {
    const result = await service.saveDocumentTag(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putDocumentTag(req: Request, res: Response) {
  try {
    const result = await service.modifyDocumentTag(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyDocumentTag(req: Request, res: Response) {
  try {
    await service.purgeDocumentTag(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllAccessPermissions(req: Request, res: Response) {
  try {
    const result = await service.fetchAccessPermissionList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleAccessPermission(req: Request, res: Response) {
  try {
    const result = await service.fetchAccessPermissionById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postAccessPermission(req: Request, res: Response) {
  try {
    const result = await service.saveAccessPermission(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putAccessPermission(req: Request, res: Response) {
  try {
    const result = await service.modifyAccessPermission(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyAccessPermission(req: Request, res: Response) {
  try {
    await service.purgeAccessPermission(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllWatermarkPolicys(req: Request, res: Response) {
  try {
    const result = await service.fetchWatermarkPolicyList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleWatermarkPolicy(req: Request, res: Response) {
  try {
    const result = await service.fetchWatermarkPolicyById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postWatermarkPolicy(req: Request, res: Response) {
  try {
    const result = await service.saveWatermarkPolicy(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putWatermarkPolicy(req: Request, res: Response) {
  try {
    const result = await service.modifyWatermarkPolicy(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyWatermarkPolicy(req: Request, res: Response) {
  try {
    await service.purgeWatermarkPolicy(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllOcrExtractions(req: Request, res: Response) {
  try {
    const result = await service.fetchOcrExtractionList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleOcrExtraction(req: Request, res: Response) {
  try {
    const result = await service.fetchOcrExtractionById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postOcrExtraction(req: Request, res: Response) {
  try {
    const result = await service.saveOcrExtraction(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putOcrExtraction(req: Request, res: Response) {
  try {
    const result = await service.modifyOcrExtraction(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyOcrExtraction(req: Request, res: Response) {
  try {
    await service.purgeOcrExtraction(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllDocumentAudits(req: Request, res: Response) {
  try {
    const result = await service.fetchDocumentAuditList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleDocumentAudit(req: Request, res: Response) {
  try {
    const result = await service.fetchDocumentAuditById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postDocumentAudit(req: Request, res: Response) {
  try {
    const result = await service.saveDocumentAudit(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putDocumentAudit(req: Request, res: Response) {
  try {
    const result = await service.modifyDocumentAudit(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyDocumentAudit(req: Request, res: Response) {
  try {
    await service.purgeDocumentAudit(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

