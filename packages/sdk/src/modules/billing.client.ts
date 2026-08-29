// ==============================================================================
// ENTERPRISE SDK CLIENT MODULE: BILLING
// ==============================================================================

import { AxiosInstance } from 'axios';

export interface BillingClientOptions {
  baseUrl: string;
  tenantId?: string;
}

export class BillingApiClient {
  private http: AxiosInstance;

  constructor(http: AxiosInstance) {
    this.http = http;
  }

  async list(params?: Record<string, any>): Promise<any> {
    const res = await this.http.get('/billing', { params });
    return res.data;
  }

  async getById(id: string): Promise<any> {
    const res = await this.http.get('/billing/' + id);
    return res.data;
  }

  async create(data: any): Promise<any> {
    const res = await this.http.post('/billing', data);
    return res.data;
  }

  async update(id: string, data: any): Promise<any> {
    const res = await this.http.put('/billing/' + id, data);
    return res.data;
  }

  async delete(id: string): Promise<any> {
    const res = await this.http.delete('/billing/' + id);
    return res.data;
  }

  async executeOperation(opName: string, payload: any): Promise<any> {
    const res = await this.http.post('/billing/ops/' + opName, payload);
    return res.data;
  }
}
