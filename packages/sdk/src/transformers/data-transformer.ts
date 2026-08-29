// Enterprise Data Serialization & Normalization Transformer
export class EnterpriseDataTransformer {
  public static serialize<T extends Record<string, any>>(entity: T): string {
    return JSON.stringify(entity, (key, value) => {
      if (value instanceof Date) {
        return { __type: 'Date', iso: value.toISOString() };
      }
      if (typeof value === 'bigint') {
        return { __type: 'BigInt', value: value.toString() };
      }
      return value;
    });
  }

  public static deserialize<T = any>(jsonString: string): T {
    return JSON.parse(jsonString, (key, value) => {
      if (value && typeof value === 'object' && value.__type === 'Date') {
        return new Date(value.iso);
      }
      if (value && typeof value === 'object' && value.__type === 'BigInt') {
        return BigInt(value.value);
      }
      return value;
    });
  }

  public static maskSensitiveFields<T extends Record<string, any>>(data: T, fieldsToMask: string[] = ['password', 'secret', 'apiKey', 'token', 'ssn', 'taxId']): T {
    const cloned = { ...data };
    for (const key of Object.keys(cloned)) {
      if (fieldsToMask.some(f => key.toLowerCase().includes(f.toLowerCase()))) {
        (cloned as any)[key] = '***REDACTED***';
      } else if (typeof cloned[key] === 'object' && cloned[key] !== null) {
        (cloned as any)[key] = this.maskSensitiveFields(cloned[key], fieldsToMask);
      }
    }
    return cloned;
  }
}
