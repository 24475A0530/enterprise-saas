// ==============================================================================
// ENTERPRISE SDK SERVICE CLIENT: COMPLIANCE
// ==============================================================================

import { AxiosInstance, AxiosRequestConfig } from 'axios';

export interface ComplianceRequestConfig extends AxiosRequestConfig {
  tenantId?: string;
  idempotencyKey?: string;
  correlationId?: string;
}

export class ComplianceServiceBridge {
  private http: AxiosInstance;
  private endpointPrefix: string;

  constructor(http: AxiosInstance) {
    this.http = http;
    this.endpointPrefix = '/api/v1/compliance';
  }

  public async queryEntities<T = any>(resource: string, params?: Record<string, any>, config?: ComplianceRequestConfig): Promise<{ data: T[]; total: number; page: number }> {
    const headers = this.buildHeaders(config);
    const response = await this.http.get(this.endpointPrefix + '/' + resource, { params, headers });
    return response.data;
  }

  public async retrieveEntity<T = any>(resource: string, id: string, config?: ComplianceRequestConfig): Promise<T> {
    const headers = this.buildHeaders(config);
    const response = await this.http.get(this.endpointPrefix + '/' + resource + '/' + id, { headers });
    return response.data;
  }

  public async persistEntity<T = any>(resource: string, payload: any, config?: ComplianceRequestConfig): Promise<T> {
    const headers = this.buildHeaders(config);
    const response = await this.http.post(this.endpointPrefix + '/' + resource, payload, { headers });
    return response.data;
  }

  public async mutateEntity<T = any>(resource: string, id: string, payload: any, config?: ComplianceRequestConfig): Promise<T> {
    const headers = this.buildHeaders(config);
    const response = await this.http.put(this.endpointPrefix + '/' + resource + '/' + id, payload, { headers });
    return response.data;
  }

  public async removeEntity(resource: string, id: string, config?: ComplianceRequestConfig): Promise<boolean> {
    const headers = this.buildHeaders(config);
    await this.http.delete(this.endpointPrefix + '/' + resource + '/' + id, { headers });
    return true;
  }

  public async triggerAction<R = any>(actionName: string, payload: any, config?: ComplianceRequestConfig): Promise<R> {
    const headers = this.buildHeaders(config);
    const response = await this.http.post(this.endpointPrefix + '/action/' + actionName, payload, { headers });
    return response.data;
  }

  private buildHeaders(config?: ComplianceRequestConfig): Record<string, string> {
    const headers: Record<string, string> = {};
    if (config?.tenantId) headers['x-tenant-slug'] = config.tenantId;
    if (config?.idempotencyKey) headers['idempotency-key'] = config.idempotencyKey;
    if (config?.correlationId) headers['x-correlation-id'] = config.correlationId;
    return headers;
  }
}
