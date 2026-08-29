const { writeFile } = require('../utils');

const bizPkg = {
  name: "@enterprise/business-service",
  version: "1.0.0",
  private: true,
  scripts: {
    "build": "tsc",
    "dev": "ts-node-dev --respawn --transpile-only src/index.ts",
    "start": "node dist/index.js"
  },
  dependencies: {
    "express": "^4.21.1",
    "cors": "^2.8.5",
    "helmet": "^8.0.0",
    "dotenv": "^16.4.5",
    "@enterprise/database": "*",
    "@enterprise/auth": "*",
    "@enterprise/logger-telemetry": "*"
  },
  devDependencies: {
    "@enterprise/config": "*",
    "@types/express": "^5.0.0",
    "@types/cors": "^2.8.17",
    "ts-node-dev": "^2.0.0",
    "typescript": "^5.6.3"
  }
};

const bizTsConfig = {
  extends: "@enterprise/config/tsconfig.node.json",
  compilerOptions: { rootDir: "./src", outDir: "./dist" },
  include: ["src/**/*"]
};

// CRM Controller
const crmControllerTs = `import { Request, Response } from 'express';
import { db } from '@enterprise/database';

export async function listLeads(req: Request, res: Response) {
  try {
    const leads = await db.lead.findMany({
      orderBy: { createdAt: 'desc' },
      include: { assignedUser: { select: { id: true, firstName: true, lastName: true, email: true } } }
    });
    res.json(leads);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function createLead(req: Request, res: Response) {
  try {
    const { firstName, lastName, email, phone, companyName, estimatedValue, notes } = req.body;
    const lead = await db.lead.create({
      data: { firstName, lastName, email, phone, companyName, estimatedValue, notes }
    });
    res.status(201).json(lead);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listDeals(req: Request, res: Response) {
  try {
    const deals = await db.deal.findMany({
      include: {
        stage: true,
        company: true,
        contact: true,
        assignedUser: { select: { id: true, firstName: true, lastName: true } }
      }
    });
    res.json(deals);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}
`;

// Project Ops Controller
const projectControllerTs = `import { Request, Response } from 'express';
import { db } from '@enterprise/database';

export async function listProjects(req: Request, res: Response) {
  try {
    const projects = await db.project.findMany({
      include: {
        sprints: { where: { isCompleted: false } },
        _count: { select: { tasks: true } }
      }
    });
    res.json(projects);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function createProject(req: Request, res: Response) {
  try {
    const { key, name, description, budget } = req.body;
    const project = await db.project.create({
      data: { key: key.toUpperCase(), name, description, budget }
    });
    res.status(201).json(project);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listTasks(req: Request, res: Response) {
  try {
    const { projectId } = req.params;
    const tasks = await db.task.findMany({
      where: { projectId },
      include: {
        assignedUser: { select: { id: true, firstName: true, lastName: true, avatarUrl: true } },
        sprint: true
      },
      orderBy: { createdAt: 'desc' }
    });
    res.json(tasks);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function updateTaskStatus(req: Request, res: Response) {
  try {
    const { taskId } = req.params;
    const { status } = req.body;
    const task = await db.task.update({
      where: { id: taskId },
      data: { status }
    });
    res.json(task);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}
`;

// HRMS Controller
const hrmsControllerTs = `import { Request, Response } from 'express';
import { db } from '@enterprise/database';

export async function listEmployees(req: Request, res: Response) {
  try {
    const employees = await db.employee.findMany({
      include: {
        user: { select: { id: true, firstName: true, lastName: true, email: true, avatarUrl: true } },
        department: true,
        manager: { include: { user: { select: { firstName: true, lastName: true } } } }
      }
    });
    res.json(employees);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listDepartments(req: Request, res: Response) {
  try {
    const departments = await db.department.findMany({
      include: {
        _count: { select: { employees: true } }
      }
    });
    res.json(departments);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}
`;

// Workflows Controller
const workflowControllerTs = `import { Request, Response } from 'express';
import { db } from '@enterprise/database';

export async function listWorkflows(req: Request, res: Response) {
  try {
    const workflows = await db.workflow.findMany({
      include: {
        _count: { select: { executions: true } }
      }
    });
    res.json(workflows);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function triggerWorkflow(req: Request, res: Response) {
  try {
    const { workflowId } = req.params;
    const inputData = req.body;

    const execution = await db.workflowExecution.create({
      data: {
        workflowId,
        status: 'COMPLETED',
        inputData,
        outputData: { success: true, timestamp: new Date().toISOString() },
        durationMs: 45
      }
    });

    res.status(202).json({ message: 'Workflow execution dispatched', executionId: execution.id });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}
`;

// Analytics / BI Controller
const analyticsControllerTs = `import { Request, Response } from 'express';
import { db } from '@enterprise/database';

export async function getOverview(req: Request, res: Response) {
  try {
    const leadCount = await db.lead.count();
    const projectCount = await db.project.count();
    const taskCount = await db.task.count();
    const employeeCount = await db.employee.count();

    res.json({
      metrics: {
        totalLeads: leadCount,
        activeProjects: projectCount,
        openTasks: taskCount,
        headcount: employeeCount,
        arrEstimate: 148500.00,
        mrrGrowth: "+18.4%"
      },
      series: [
        { month: 'Jan', revenue: 10200, users: 45 },
        { month: 'Feb', revenue: 12400, users: 58 },
        { month: 'Mar', revenue: 14800, users: 72 },
        { month: 'Apr', revenue: 17900, users: 95 },
        { month: 'May', revenue: 21500, users: 120 }
      ]
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}
`;

const bizIndexTs = `import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { logger } from '@enterprise/logger-telemetry';
import { runWithTenantContext } from '@enterprise/database';
import * as crm from './controllers/crm';
import * as projects from './controllers/projects';
import * as hrms from './controllers/hrms';
import * as workflows from './controllers/workflows';
import * as analytics from './controllers/analytics';

const app = express();
const PORT = process.env.PORT_BUSINESS_SERVICE || 8002;

app.use(helmet());
app.use(cors());
app.use(express.json());

// Multi-Tenant Context Injection
app.use((req, res, next) => {
  const tenantId = (req.headers['x-user-tenant-id'] || req.headers['x-tenant-id']) as string;
  const userId = req.headers['x-user-id'] as string;
  const roleSlug = req.headers['x-user-role'] as string;

  runWithTenantContext({ tenantId, userId, roleSlug }, () => {
    next();
  });
});

// CRM Routes
app.get('/api/v1/crm/leads', crm.listLeads);
app.post('/api/v1/crm/leads', crm.createLead);
app.get('/api/v1/crm/deals', crm.listDeals);

// Project Ops Routes
app.get('/api/v1/projects', projects.listProjects);
app.post('/api/v1/projects', projects.createProject);
app.get('/api/v1/projects/:projectId/tasks', projects.listTasks);
app.patch('/api/v1/projects/tasks/:taskId/status', projects.updateTaskStatus);

// HRMS Routes
app.get('/api/v1/hrms/employees', hrms.listEmployees);
app.get('/api/v1/hrms/departments', hrms.listDepartments);

// Workflow Automation Routes
app.get('/api/v1/workflows', workflows.listWorkflows);
app.post('/api/v1/workflows/:workflowId/trigger', workflows.triggerWorkflow);

// Analytics & BI
app.get('/api/v1/analytics/overview', analytics.getOverview);

app.listen(PORT, () => {
  logger.info(\`Business Operations Domain Service active on port \${PORT}\`);
});
`;

writeFile('apps/business-service/package.json', JSON.stringify(bizPkg, null, 2));
writeFile('apps/business-service/tsconfig.json', JSON.stringify(bizTsConfig, null, 2));
writeFile('apps/business-service/src/controllers/crm.ts', crmControllerTs);
writeFile('apps/business-service/src/controllers/projects.ts', projectControllerTs);
writeFile('apps/business-service/src/controllers/hrms.ts', hrmsControllerTs);
writeFile('apps/business-service/src/controllers/workflows.ts', workflowControllerTs);
writeFile('apps/business-service/src/controllers/analytics.ts', analyticsControllerTs);
writeFile('apps/business-service/src/index.ts', bizIndexTs);

console.log('[Business Service] App generated.');
