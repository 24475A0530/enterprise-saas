// ==============================================================================
// ENTERPRISE SDK CLIENT MODULE: HRMS
// ==============================================================================

import { AxiosInstance } from 'axios';

export interface HrmsClientOptions {
  baseUrl: string;
  tenantId?: string;
}

export class HrmsApiClient {
  private http: AxiosInstance;

  constructor(http: AxiosInstance) {
    this.http = http;
  }

  async list(params?: Record<string, any>): Promise<any> {
    const res = await this.http.get('/hrms', { params });
    return res.data;
  }

  async getById(id: string): Promise<any> {
    const res = await this.http.get('/hrms/' + id);
    return res.data;
  }

  async create(data: any): Promise<any> {
    const res = await this.http.post('/hrms', data);
    return res.data;
  }

  async update(id: string, data: any): Promise<any> {
    const res = await this.http.put('/hrms/' + id, data);
    return res.data;
  }

  async delete(id: string): Promise<any> {
    const res = await this.http.delete('/hrms/' + id);
    return res.data;
  }

  async executeOperation(opName: string, payload: any): Promise<any> {
    const res = await this.http.post('/hrms/ops/' + opName, payload);
    return res.data;
  }
}
