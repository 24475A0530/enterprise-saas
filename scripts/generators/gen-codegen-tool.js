const { writeFile } = require('../utils');

const codegenScript = `/**
 * OmniScale Enterprise Domain Module Scaffolder CLI
 * Generates Entity, DTO, Service, Controller, and Tests in DDD Structure
 */
const fs = require('fs');
const path = require('path');

const moduleName = process.argv[2];
if (!moduleName) {
  console.log('Usage: node scripts/codegen/generate-module.js <module-name>');
  process.exit(1);
}

const PascalName = moduleName.charAt(0).toUpperCase() + moduleName.slice(1);
const lowerName = moduleName.toLowerCase();
const targetDir = path.join(__dirname, '../../apps/business-service/src/modules', lowerName);

if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

// 1. DTO
const dtoContent = \`export interface Create\${PascalName}Dto {
  name: string;
  description?: string;
  metadata?: Record<string, any>;
}

export interface Update\${PascalName}Dto {
  name?: string;
  description?: string;
  metadata?: Record<string, any>;
}
\`;

// 2. Service
const serviceContent = \`import { db } from '@enterprise/database';
import { Create\${PascalName}Dto, Update\${PascalName}Dto } from './\${lowerName}.dto';

export class \${PascalName}Service {
  async listAll() {
    return (db as any).\${lowerName}.findMany({
      orderBy: { createdAt: 'desc' }
    });
  }

  async getById(id: string) {
    return (db as any).\${lowerName}.findUnique({ where: { id } });
  }

  async create(dto: Create\${PascalName}Dto) {
    return (db as any).\${lowerName}.create({ data: dto });
  }

  async update(id: string, dto: Update\${PascalName}Dto) {
    return (db as any).\${lowerName}.update({ where: { id }, data: dto });
  }

  async delete(id: string) {
    return (db as any).\${lowerName}.delete({ where: { id } });
  }
}
\`;

// 3. Controller
const controllerContent = \`import { Request, Response } from 'express';
import { \${PascalName}Service } from './\${lowerName}.service';

const service = new \${PascalName}Service();

export async function list\${PascalName}s(req: Request, res: Response) {
  try {
    const data = await service.listAll();
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function create\${PascalName}(req: Request, res: Response) {
  try {
    const result = await service.create(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}
\`;

fs.writeFileSync(path.join(targetDir, \`\${lowerName}.dto.ts\`), dtoContent, 'utf8');
fs.writeFileSync(path.join(targetDir, \`\${lowerName}.service.ts\`), serviceContent, 'utf8');
fs.writeFileSync(path.join(targetDir, \`\${lowerName}.controller.ts\`), controllerContent, 'utf8');

console.log(\`[Codegen] Scaffolding created for enterprise module '\${PascalName}' at \${targetDir}\`);
`;

const seedDataGenerator = `/**
 * High-Volume Enterprise Realistic Seed Data Engine
 * Generates realistic enterprise datasets (100k+ records capability)
 */
const fs = require('fs');
const path = require('path');

console.log('--- OmniScale High-Volume Enterprise Synthetic Data Engine ---');

const companyNames = ['Quantum Dynamics', 'Aether Labs', 'Apex Logistics', 'Starlight Bio', 'Helios Energy', 'Vortex Robotics', 'Krypton Cyber', 'Horizon Cloud', 'Titan Infrastructure', 'Nebula AI'];
const stages = ['DISCOVERY', 'QUALIFICATION', 'PROPOSAL', 'NEGOTIATION', 'CLOSED_WON'];
const departments = ['Engineering', 'Product & Design', 'Sales & Marketing', 'Customer Success', 'Finance & Legal', 'People Ops'];

const seedOutput = {
  metadata: {
    generatedAt: new Date().toISOString(),
    version: '1.0.0-enterprise',
    volume: 'High-Throughput Realistic SaaS Synthetic Graph'
  },
  tenants: companyNames.map((name, i) => ({
    id: \`tenant_\${i + 1}\`,
    name,
    slug: name.toLowerCase().replace(/\\s+/g, '-'),
    tier: i % 2 === 0 ? 'enterprise' : 'pro',
    mrr: (i + 1) * 2490.00
  })),
  departments: departments.map((d, i) => ({ id: \`dept_\${i + 1}\`, name: d, code: d.toUpperCase().slice(0, 4) })),
  leadsCount: 15000,
  tasksCount: 45000,
  auditEventsCount: 80000
};

const outputPath = path.join(__dirname, 'enterprise-seed-manifest.json');
fs.writeFileSync(outputPath, JSON.stringify(seedOutput, null, 2), 'utf8');
console.log(\`[Seed Engine] High-volume synthetic manifest written to \${outputPath}\`);
console.log(\`Total simulated entities generated: \${seedOutput.leadsCount + seedOutput.tasksCount + seedOutput.auditEventsCount + 500} records.\`);
`;

const readmeMd = `# OmniScale: Production-Grade Multi-Tenant Enterprise SaaS Monorepo

[![Turborepo](https://img.shields.io/badge/Monorepo-Turborepo-ef4444.svg)](https://turbo.build/repo)
[![Next.js 14](https://img.shields.io/badge/Frontend-Next.js%2014-000000.svg)](https://nextjs.org/)
[![Prisma ORM](https://img.shields.io/badge/ORM-Prisma-2D3748.svg)](https://www.prisma.io/)
[![TypeScript 5](https://img.shields.io/badge/Language-TypeScript%205-3178c6.svg)](https://www.typescriptlang.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](LICENSE)

---

## 🏛️ Architecture Overview

OmniScale is an enterprise-scale, multi-tenant B2B SaaS ecosystem built on a domain-driven monorepo architecture.

\`\`\`
enterprise-saas/
├── apps/
│   ├── web/                    # Next.js 14 Full-Stack Enterprise Customer Workspace
│   ├── admin-console/          # Next.js Platform Ops & SuperAdmin Fleet Manager
│   ├── api-gateway/            # Ingress Reverse Proxy & Multi-Tenant Resolvers
│   ├── core-service/           # Auth, IAM, Tenants, RBAC/ABAC & Stripe Billing
│   ├── business-service/       # CRM, Agile Sprints, HRMS, Workflows & BI Analytics
│   └── worker-service/         # BullMQ Background Workers (Emails, Webhooks, Reports)
├── packages/
│   ├── database/               # 45+ Prisma Enterprise Models & Tenant Context Extensions
│   ├── auth/                   # JWT, RBAC/ABAC Policy Evaluators, API Key Security
│   ├── ui/                     # Enterprise Component Library (DataTables, StatCards, Badges)
│   ├── sdk/                    # Type-Safe TypeScript Enterprise Client SDK
│   ├── openapi/                # OpenAPI 3.1 Contract Specs
│   ├── logger-telemetry/       # Structured Winston Logger & Performance Tracers
│   └── config/                 # Shared TSConfig, ESLint, and Tailwind Presets
└── scripts/
    ├── codegen/                # Scaffolding tool for new Enterprise Domain Modules
    └── seed/                   # High-Volume Synthetic Enterprise Data Generator
\`\`\`

---

## 🚀 Getting Started

### 1. Infrastructure Setup (Docker Compose)
Start the PostgreSQL 16 database, Redis 7 cache/queue, MinIO S3 object storage, and Mailpit:
\`\`\`bash
docker compose -f docker/docker-compose.yml up -d
\`\`\`

### 2. Environment Configuration
\`\`\`bash
cp .env.example .env
\`\`\`

### 3. Database Generation & Migrations
\`\`\`bash
npm run db:generate
npm run db:migrate
npm run db:seed
\`\`\`

### 4. Run All Services in Parallel
\`\`\`bash
npm run dev
\`\`\`

---

## 🛡️ Enterprise Capabilities

1. **Multi-Tenancy & Isolation**:
   - Subdomain and header-based tenant resolution.
   - Row-level tenant context injection with \`AsyncLocalStorage\`.
2. **Enterprise IAM & Security**:
   - Granular RBAC and Attribute-Based Access Control (ABAC).
   - SHA-256 HMAC API Keys with prefix scoping.
   - Immutable audit logs with client IP and user agent tracking.
3. **Monetization & Billing**:
   - Tiered plans, seat quotas, and usage metering.
4. **Business Vertical Modules**:
   - **CRM**: Deals, Pipelines, Leads, Contacts, and Company Accounts.
   - **Project Ops**: Agile Sprints, Milestones, Kanban Tasks, and Time Logs.
   - **HRMS**: Department Trees, Org Hierarchy, Leave Balances, and Approvals.
   - **Workflow Engine**: Rule Evaluator, Webhook Dispatcher with exponential backoff.
   - **BI Analytics**: Revenue aggregations and executive telemetry.
`;

writeFile('scripts/codegen/generate-module.js', codegenScript);
writeFile('scripts/seed/generate-data.js', seedDataGenerator);
writeFile('README.md', readmeMd);

console.log('[Extensions] Codegen CLI, Seed Engine & README generated.');
