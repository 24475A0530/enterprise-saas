// ==============================================================================
// ENTERPRISE SDK CLIENT MODULE: INTEGRATIONS
// ==============================================================================

import { AxiosInstance } from 'axios';

export interface IntegrationsClientOptions {
  baseUrl: string;
  tenantId?: string;
}

export class IntegrationsApiClient {
  private http: AxiosInstance;

  constructor(http: AxiosInstance) {
    this.http = http;
  }

  async list(params?: Record<string, any>): Promise<any> {
    const res = await this.http.get('/integrations', { params });
    return res.data;
  }

  async getById(id: string): Promise<any> {
    const res = await this.http.get('/integrations/' + id);
    return res.data;
  }

  async create(data: any): Promise<any> {
    const res = await this.http.post('/integrations', data);
    return res.data;
  }

  async update(id: string, data: any): Promise<any> {
    const res = await this.http.put('/integrations/' + id, data);
    return res.data;
  }

  async delete(id: string): Promise<any> {
    const res = await this.http.delete('/integrations/' + id);
    return res.data;
  }

  async executeOperation(opName: string, payload: any): Promise<any> {
    const res = await this.http.post('/integrations/ops/' + opName, payload);
    return res.data;
  }
}
