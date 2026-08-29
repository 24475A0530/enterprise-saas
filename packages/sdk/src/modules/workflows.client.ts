// ==============================================================================
// ENTERPRISE SDK CLIENT MODULE: WORKFLOWS
// ==============================================================================

import { AxiosInstance } from 'axios';

export interface WorkflowsClientOptions {
  baseUrl: string;
  tenantId?: string;
}

export class WorkflowsApiClient {
  private http: AxiosInstance;

  constructor(http: AxiosInstance) {
    this.http = http;
  }

  async list(params?: Record<string, any>): Promise<any> {
    const res = await this.http.get('/workflows', { params });
    return res.data;
  }

  async getById(id: string): Promise<any> {
    const res = await this.http.get('/workflows/' + id);
    return res.data;
  }

  async create(data: any): Promise<any> {
    const res = await this.http.post('/workflows', data);
    return res.data;
  }

  async update(id: string, data: any): Promise<any> {
    const res = await this.http.put('/workflows/' + id, data);
    return res.data;
  }

  async delete(id: string): Promise<any> {
    const res = await this.http.delete('/workflows/' + id);
    return res.data;
  }

  async executeOperation(opName: string, payload: any): Promise<any> {
    const res = await this.http.post('/workflows/ops/' + opName, payload);
    return res.data;
  }
}
