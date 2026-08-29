// ==============================================================================
// ENTERPRISE SCHEMA VALIDATOR & DATA INTEGRITY GUARD: PROCESSDEFINITION
// ==============================================================================

export interface ProcessDefinitionValidationSchema {
  id?: string;
  tenantId: string;
  name?: string;
  status?: string;
  createdAt?: Date;
  attributes?: Record<string, any>;
  [key: string]: any;
}

export class ProcessDefinitionValidator {
  public static validate(data: Partial<ProcessDefinitionValidationSchema>): { isValid: boolean; errors: Record<string, string> } {
    const errors: Record<string, string> = {};

    if (!data) {
      errors.root = 'Validation target cannot be empty or null';
      return { isValid: false, errors };
    }

    if (!data.tenantId || typeof data.tenantId !== 'string') {
      errors.tenantId = 'Field tenantId is mandatory and must be a valid string identifier';
    }

    if (data.name !== undefined && (typeof data.name !== 'string' || data.name.trim().length === 0)) {
      errors.name = 'Field name must be a non-empty string when supplied';
    }

    if (data.status !== undefined && typeof data.status !== 'string') {
      errors.status = 'Field status must be a string code';
    }

    return {
      isValid: Object.keys(errors).length === 0,
      errors
    };
  }

  public static sanitize(input: Record<string, any>): Record<string, any> {
    const sanitized: Record<string, any> = {};
    for (const [key, val] of Object.entries(input)) {
      if (typeof val === 'string') {
        sanitized[key] = val.trim();
      } else if (val !== null && val !== undefined) {
        sanitized[key] = val;
      }
    }
    return sanitized;
  }
}
