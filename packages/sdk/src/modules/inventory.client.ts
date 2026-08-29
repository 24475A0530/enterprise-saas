// ==============================================================================
// ENTERPRISE SDK CLIENT MODULE: INVENTORY
// ==============================================================================

import { AxiosInstance } from 'axios';

export interface InventoryClientOptions {
  baseUrl: string;
  tenantId?: string;
}

export class InventoryApiClient {
  private http: AxiosInstance;

  constructor(http: AxiosInstance) {
    this.http = http;
  }

  async list(params?: Record<string, any>): Promise<any> {
    const res = await this.http.get('/inventory', { params });
    return res.data;
  }

  async getById(id: string): Promise<any> {
    const res = await this.http.get('/inventory/' + id);
    return res.data;
  }

  async create(data: any): Promise<any> {
    const res = await this.http.post('/inventory', data);
    return res.data;
  }

  async update(id: string, data: any): Promise<any> {
    const res = await this.http.put('/inventory/' + id, data);
    return res.data;
  }

  async delete(id: string): Promise<any> {
    const res = await this.http.delete('/inventory/' + id);
    return res.data;
  }

  async executeOperation(opName: string, payload: any): Promise<any> {
    const res = await this.http.post('/inventory/ops/' + opName, payload);
    return res.data;
  }
}
