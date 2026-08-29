// ==============================================================================
// ENTERPRISE SDK CLIENT MODULE: ANALYTICS
// ==============================================================================

import { AxiosInstance } from 'axios';

export interface AnalyticsClientOptions {
  baseUrl: string;
  tenantId?: string;
}

export class AnalyticsApiClient {
  private http: AxiosInstance;

  constructor(http: AxiosInstance) {
    this.http = http;
  }

  async list(params?: Record<string, any>): Promise<any> {
    const res = await this.http.get('/analytics', { params });
    return res.data;
  }

  async getById(id: string): Promise<any> {
    const res = await this.http.get('/analytics/' + id);
    return res.data;
  }

  async create(data: any): Promise<any> {
    const res = await this.http.post('/analytics', data);
    return res.data;
  }

  async update(id: string, data: any): Promise<any> {
    const res = await this.http.put('/analytics/' + id, data);
    return res.data;
  }

  async delete(id: string): Promise<any> {
    const res = await this.http.delete('/analytics/' + id);
    return res.data;
  }

  async executeOperation(opName: string, payload: any): Promise<any> {
    const res = await this.http.post('/analytics/ops/' + opName, payload);
    return res.data;
  }
}
