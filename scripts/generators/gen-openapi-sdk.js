const { writeFile } = require('../utils');

const openapiPkg = {
  name: "@enterprise/openapi",
  version: "1.0.0",
  private: true,
  main: "./dist/index.js",
  types: "./dist/index.d.ts",
  scripts: { "build": "tsc" },
  devDependencies: {
    "@enterprise/config": "*",
    "typescript": "^5.6.3"
  }
};

const openapiTsConfig = {
  extends: "@enterprise/config/tsconfig.node.json",
  compilerOptions: { rootDir: "./src", outDir: "./dist" },
  include: ["src/**/*"]
};

const openapiSpec = {
  openapi: "3.1.0",
  info: {
    title: "OmniScale Enterprise SaaS API",
    version: "1.0.0",
    description: "Enterprise Multi-Tenant SaaS Gateway, Core IAM, Billing, CRM, Projects, HRMS, and Workflows"
  },
  servers: [
    { url: "http://localhost:8000/api/v1", description: "API Gateway" }
  ],
  paths: {
    "/auth/login": {
      post: {
        summary: "User Authentication",
        requestBody: {
          content: { "application/json": { schema: { type: "object", properties: { email: { type: "string" }, password: { type: "string" } } } } }
        },
        responses: { "200": { description: "JWT Session" } }
      }
    },
    "/crm/leads": {
      get: { summary: "List Leads", responses: { "200": { description: "Leads Array" } } },
      post: { summary: "Create Lead", responses: { "201": { description: "Lead Created" } } }
    },
    "/projects": {
      get: { summary: "List Projects", responses: { "200": { description: "Projects List" } } }
    },
    "/hrms/employees": {
      get: { summary: "List Employees", responses: { "200": { description: "Employees List" } } }
    },
    "/workflows": {
      get: { summary: "List Workflows", responses: { "200": { description: "Workflows List" } } }
    }
  }
};

const openapiIndex = `export const openApiSpecification = ${JSON.stringify(openapiSpec, null, 2)};
`;

const sdkPkg = {
  name: "@enterprise/sdk",
  version: "1.0.0",
  private: true,
  main: "./dist/index.js",
  types: "./dist/index.d.ts",
  scripts: { "build": "tsc" },
  dependencies: {
    "axios": "^1.7.7"
  },
  devDependencies: {
    "@enterprise/config": "*",
    "typescript": "^5.6.3"
  }
};

const sdkTsConfig = {
  extends: "@enterprise/config/tsconfig.node.json",
  compilerOptions: { rootDir: "./src", outDir: "./dist" },
  include: ["src/**/*"]
};

const sdkClientTs = `import axios, { AxiosInstance, AxiosRequestConfig } from 'axios';

export interface SdkOptions {
  baseUrl: string;
  apiKey?: string;
  token?: string;
  tenantSlug?: string;
}

export class OmniScaleClient {
  private http: AxiosInstance;

  constructor(options: SdkOptions) {
    this.http = axios.create({
      baseURL: options.baseUrl,
      headers: {
        'Content-Type': 'application/json',
        ...(options.apiKey ? { 'X-API-Key': options.apiKey } : {}),
        ...(options.token ? { 'Authorization': \`Bearer \${options.token}\` } : {}),
        ...(options.tenantSlug ? { 'X-Tenant-Slug': options.tenantSlug } : {})
      }
    });
  }

  public get auth() {
    return {
      login: (data: any) => this.http.post('/auth/login', data).then(r => r.data),
      register: (data: any) => this.http.post('/auth/register', data).then(r => r.data),
      getProfile: () => this.http.get('/auth/me').then(r => r.data),
    };
  }

  public get crm() {
    return {
      getLeads: (params?: any) => this.http.get('/crm/leads', { params }).then(r => r.data),
      createLead: (data: any) => this.http.post('/crm/leads', data).then(r => r.data),
      getDeals: (params?: any) => this.http.get('/crm/deals', { params }).then(r => r.data),
      createDeal: (data: any) => this.http.post('/crm/deals', data).then(r => r.data),
      getPipeline: () => this.http.get('/crm/pipeline').then(r => r.data)
    };
  }

  public get projects() {
    return {
      list: (params?: any) => this.http.get('/projects', { params }).then(r => r.data),
      create: (data: any) => this.http.post('/projects', data).then(r => r.data),
      getTasks: (projectId: string, params?: any) => this.http.get(\`/projects/\${projectId}/tasks\`, { params }).then(r => r.data),
      createTask: (projectId: string, data: any) => this.http.post(\`/projects/\${projectId}/tasks\`, data).then(r => r.data),
      updateTaskStatus: (taskId: string, status: string) => this.http.patch(\`/projects/tasks/\${taskId}/status\`, { status }).then(r => r.data)
    };
  }

  public get hrms() {
    return {
      getEmployees: (params?: any) => this.http.get('/hrms/employees', { params }).then(r => r.data),
      getDepartments: () => this.http.get('/hrms/departments').then(r => r.data),
      requestLeave: (data: any) => this.http.post('/hrms/leaves', data).then(r => r.data),
      getOrgHierarchy: () => this.http.get('/hrms/org-tree').then(r => r.data)
    };
  }

  public get workflows() {
    return {
      list: () => this.http.get('/workflows').then(r => r.data),
      create: (data: any) => this.http.post('/workflows', data).then(r => r.data),
      trigger: (workflowId: string, payload: any) => this.http.post(\`/workflows/\${workflowId}/trigger\`, payload).then(r => r.data),
      getExecutions: (workflowId: string) => this.http.get(\`/workflows/\${workflowId}/executions\`).then(r => r.data)
    };
  }

  public get analytics() {
    return {
      getOverview: () => this.http.get('/analytics/overview').then(r => r.data),
      getRevenueMetrics: () => this.http.get('/analytics/revenue').then(r => r.data),
      getAuditLogs: (params?: any) => this.http.get('/audit-logs', { params }).then(r => r.data)
    };
  }
}
`;

const sdkIndexTs = `export * from './client';
`;

writeFile('packages/openapi/package.json', JSON.stringify(openapiPkg, null, 2));
writeFile('packages/openapi/tsconfig.json', JSON.stringify(openapiTsConfig, null, 2));
writeFile('packages/openapi/src/index.ts', openapiIndex);

writeFile('packages/sdk/package.json', JSON.stringify(sdkPkg, null, 2));
writeFile('packages/sdk/tsconfig.json', JSON.stringify(sdkTsConfig, null, 2));
writeFile('packages/sdk/src/client.ts', sdkClientTs);
writeFile('packages/sdk/src/index.ts', sdkIndexTs);

console.log('[OpenAPI & SDK] Packages generated.');
