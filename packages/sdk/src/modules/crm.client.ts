// ==============================================================================
// ENTERPRISE SDK CLIENT MODULE: CRM
// ==============================================================================

import { AxiosInstance } from 'axios';

export interface CrmClientOptions {
  baseUrl: string;
  tenantId?: string;
}

export class CrmApiClient {
  private http: AxiosInstance;

  constructor(http: AxiosInstance) {
    this.http = http;
  }

  async list(params?: Record<string, any>): Promise<any> {
    const res = await this.http.get('/crm', { params });
    return res.data;
  }

  async getById(id: string): Promise<any> {
    const res = await this.http.get('/crm/' + id);
    return res.data;
  }

  async create(data: any): Promise<any> {
    const res = await this.http.post('/crm', data);
    return res.data;
  }

  async update(id: string, data: any): Promise<any> {
    const res = await this.http.put('/crm/' + id, data);
    return res.data;
  }

  async delete(id: string): Promise<any> {
    const res = await this.http.delete('/crm/' + id);
    return res.data;
  }

  async executeOperation(opName: string, payload: any): Promise<any> {
    const res = await this.http.post('/crm/ops/' + opName, payload);
    return res.data;
  }
}
