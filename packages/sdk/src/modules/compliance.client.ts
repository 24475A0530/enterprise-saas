// ==============================================================================
// ENTERPRISE SDK CLIENT MODULE: COMPLIANCE
// ==============================================================================

import { AxiosInstance } from 'axios';

export interface ComplianceClientOptions {
  baseUrl: string;
  tenantId?: string;
}

export class ComplianceApiClient {
  private http: AxiosInstance;

  constructor(http: AxiosInstance) {
    this.http = http;
  }

  async list(params?: Record<string, any>): Promise<any> {
    const res = await this.http.get('/compliance', { params });
    return res.data;
  }

  async getById(id: string): Promise<any> {
    const res = await this.http.get('/compliance/' + id);
    return res.data;
  }

  async create(data: any): Promise<any> {
    const res = await this.http.post('/compliance', data);
    return res.data;
  }

  async update(id: string, data: any): Promise<any> {
    const res = await this.http.put('/compliance/' + id, data);
    return res.data;
  }

  async delete(id: string): Promise<any> {
    const res = await this.http.delete('/compliance/' + id);
    return res.data;
  }

  async executeOperation(opName: string, payload: any): Promise<any> {
    const res = await this.http.post('/compliance/ops/' + opName, payload);
    return res.data;
  }
}
