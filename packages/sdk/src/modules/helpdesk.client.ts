// ==============================================================================
// ENTERPRISE SDK CLIENT MODULE: HELPDESK
// ==============================================================================

import { AxiosInstance } from 'axios';

export interface HelpdeskClientOptions {
  baseUrl: string;
  tenantId?: string;
}

export class HelpdeskApiClient {
  private http: AxiosInstance;

  constructor(http: AxiosInstance) {
    this.http = http;
  }

  async list(params?: Record<string, any>): Promise<any> {
    const res = await this.http.get('/helpdesk', { params });
    return res.data;
  }

  async getById(id: string): Promise<any> {
    const res = await this.http.get('/helpdesk/' + id);
    return res.data;
  }

  async create(data: any): Promise<any> {
    const res = await this.http.post('/helpdesk', data);
    return res.data;
  }

  async update(id: string, data: any): Promise<any> {
    const res = await this.http.put('/helpdesk/' + id, data);
    return res.data;
  }

  async delete(id: string): Promise<any> {
    const res = await this.http.delete('/helpdesk/' + id);
    return res.data;
  }

  async executeOperation(opName: string, payload: any): Promise<any> {
    const res = await this.http.post('/helpdesk/ops/' + opName, payload);
    return res.data;
  }
}
