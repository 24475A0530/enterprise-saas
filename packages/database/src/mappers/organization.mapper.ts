// ==============================================================================
// DATABASE ENTITY MAPPER & TYPE GUARD: ORGANIZATION
// ==============================================================================

export interface OrganizationRowData {
  id: string;
  tenant_id: string;
  created_at: Date;
  updated_at: Date;
  deleted_at?: Date | null;
  payload_json?: string;
  status_code?: string;
  version_seq?: number;
  [key: string]: any;
}

export class OrganizationEntityMapper {
  public static toDomainModel(raw: OrganizationRowData): any {
    return {
      id: raw.id,
      tenantId: raw.tenant_id,
      createdAt: new Date(raw.created_at),
      updatedAt: new Date(raw.updated_at),
      deletedAt: raw.deleted_at ? new Date(raw.deleted_at) : null,
      status: raw.status_code || 'ACTIVE',
      version: raw.version_seq || 1,
      attributes: raw.payload_json ? JSON.parse(raw.payload_json) : {}
    };
  }

  public static toPersistenceRow(domain: any): OrganizationRowData {
    return {
      id: domain.id || 'id_' + Math.random().toString(36).substring(7),
      tenant_id: domain.tenantId || 'tenant_default',
      created_at: domain.createdAt || new Date(),
      updated_at: new Date(),
      deleted_at: domain.deletedAt || null,
      status_code: domain.status || 'ACTIVE',
      version_seq: (domain.version || 0) + 1,
      payload_json: JSON.stringify(domain.attributes || {})
    };
  }

  public static validate(entity: any): { valid: boolean; errors: string[] } {
    const errors: string[] = [];
    if (!entity) errors.push('Entity cannot be null or undefined');
    if (entity && !entity.tenantId && !entity.tenant_id) errors.push('Missing tenant isolation key');
    return { valid: errors.length === 0, errors };
  }
}
