// ==============================================================================
// ENTERPRISE SDK CLIENT MODULE: AUDIT
// ==============================================================================

import { AxiosInstance } from 'axios';

export interface AuditClientOptions {
  baseUrl: string;
  tenantId?: string;
}

export class AuditApiClient {
  private http: AxiosInstance;

  constructor(http: AxiosInstance) {
    this.http = http;
  }

  async list(params?: Record<string, any>): Promise<any> {
    const res = await this.http.get('/audit', { params });
    return res.data;
  }

  async getById(id: string): Promise<any> {
    const res = await this.http.get('/audit/' + id);
    return res.data;
  }

  async create(data: any): Promise<any> {
    const res = await this.http.post('/audit', data);
    return res.data;
  }

  async update(id: string, data: any): Promise<any> {
    const res = await this.http.put('/audit/' + id, data);
    return res.data;
  }

  async delete(id: string): Promise<any> {
    const res = await this.http.delete('/audit/' + id);
    return res.data;
  }

  async executeOperation(opName: string, payload: any): Promise<any> {
    const res = await this.http.post('/audit/ops/' + opName, payload);
    return res.data;
  }
}
