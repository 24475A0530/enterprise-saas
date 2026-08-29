import express from 'express';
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
  logger.info(`Business Operations Domain Service active on port ${PORT}`);
});
