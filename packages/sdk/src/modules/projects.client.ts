// ==============================================================================
// ENTERPRISE SDK CLIENT MODULE: PROJECTS
// ==============================================================================

import { AxiosInstance } from 'axios';

export interface ProjectsClientOptions {
  baseUrl: string;
  tenantId?: string;
}

export class ProjectsApiClient {
  private http: AxiosInstance;

  constructor(http: AxiosInstance) {
    this.http = http;
  }

  async list(params?: Record<string, any>): Promise<any> {
    const res = await this.http.get('/projects', { params });
    return res.data;
  }

  async getById(id: string): Promise<any> {
    const res = await this.http.get('/projects/' + id);
    return res.data;
  }

  async create(data: any): Promise<any> {
    const res = await this.http.post('/projects', data);
    return res.data;
  }

  async update(id: string, data: any): Promise<any> {
    const res = await this.http.put('/projects/' + id, data);
    return res.data;
  }

  async delete(id: string): Promise<any> {
    const res = await this.http.delete('/projects/' + id);
    return res.data;
  }

  async executeOperation(opName: string, payload: any): Promise<any> {
    const res = await this.http.post('/projects/ops/' + opName, payload);
    return res.data;
  }
}
