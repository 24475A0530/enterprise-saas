// ==============================================================================
// ENTERPRISE SDK CLIENT MODULE: IAM
// ==============================================================================

import { AxiosInstance } from 'axios';

export interface IamClientOptions {
  baseUrl: string;
  tenantId?: string;
}

export class IamApiClient {
  private http: AxiosInstance;

  constructor(http: AxiosInstance) {
    this.http = http;
  }

  async list(params?: Record<string, any>): Promise<any> {
    const res = await this.http.get('/iam', { params });
    return res.data;
  }

  async getById(id: string): Promise<any> {
    const res = await this.http.get('/iam/' + id);
    return res.data;
  }

  async create(data: any): Promise<any> {
    const res = await this.http.post('/iam', data);
    return res.data;
  }

  async update(id: string, data: any): Promise<any> {
    const res = await this.http.put('/iam/' + id, data);
    return res.data;
  }

  async delete(id: string): Promise<any> {
    const res = await this.http.delete('/iam/' + id);
    return res.data;
  }

  async executeOperation(opName: string, payload: any): Promise<any> {
    const res = await this.http.post('/iam/ops/' + opName, payload);
    return res.data;
  }
}
