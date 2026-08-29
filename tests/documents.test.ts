import { DocumentsService } from '../apps/business-service/src/modules/documents/documents.service';

describe('Enterprise Suite: Documents', () => {
  let s: DocumentsService;

  beforeEach(() => {
    s = new DocumentsService();
  });

  it('should test uploadDocument', async () => {
    const res = await s.uploadDocument({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test createVersion', async () => {
    const res = await s.createVersion({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test requestSignature', async () => {
    const res = await s.requestSignature({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test signDocument', async () => {
    const res = await s.signDocument({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test extractOcrText', async () => {
    const res = await s.extractOcrText({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test applyWatermark', async () => {
    const res = await s.applyWatermark({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test revokeDocumentAccess', async () => {
    const res = await s.revokeDocumentAccess({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test archiveDocument', async () => {
    const res = await s.archiveDocument({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test verifySignatureCert', async () => {
    const res = await s.verifySignatureCert({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test searchDocumentCorpus', async () => {
    const res = await s.searchDocumentCorpus({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should list Document', async () => {
    const res = await s.fetchDocumentList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list Folder', async () => {
    const res = await s.fetchFolderList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list DocumentVersion', async () => {
    const res = await s.fetchDocumentVersionList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list DigitalSignature', async () => {
    const res = await s.fetchDigitalSignatureList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list SignatureRecipient', async () => {
    const res = await s.fetchSignatureRecipientList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list DocumentTag', async () => {
    const res = await s.fetchDocumentTagList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list AccessPermission', async () => {
    const res = await s.fetchAccessPermissionList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list WatermarkPolicy', async () => {
    const res = await s.fetchWatermarkPolicyList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list OcrExtraction', async () => {
    const res = await s.fetchOcrExtractionList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list DocumentAudit', async () => {
    const res = await s.fetchDocumentAuditList();
    expect(Array.isArray(res.items)).toBe(true);
  });

});
