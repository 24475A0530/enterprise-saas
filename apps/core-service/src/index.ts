import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { logger } from '@enterprise/logger-telemetry';
import { runWithTenantContext } from '@enterprise/database';
import * as authController from './controllers/auth';
import * as tenantController from './controllers/tenants';
import * as billingController from './controllers/billing';

const app = express();
const PORT = process.env.PORT_CORE_SERVICE || 8001;

app.use(helmet());
app.use(cors());
app.use(express.json());

// Inject AsyncLocalStorage context for all downstream DB calls
app.use((req, res, next) => {
  const tenantId = (req.headers['x-user-tenant-id'] || req.headers['x-tenant-id']) as string;
  const userId = req.headers['x-user-id'] as string;
  const roleSlug = req.headers['x-user-role'] as string;

  runWithTenantContext({ tenantId, userId, roleSlug }, () => {
    next();
  });
});

// Auth Endpoints
app.post('/api/v1/auth/login', authController.login);
app.post('/api/v1/auth/register', authController.register);

// Tenant Management Endpoints
app.get('/api/v1/tenants/profile', tenantController.getTenantProfile);
app.put('/api/v1/tenants/settings', tenantController.updateTenantSettings);

// Billing Endpoints
app.get('/api/v1/billing/subscription', billingController.getSubscription);

app.listen(PORT, () => {
  logger.info(`Core IAM & Tenant Service active on port ${PORT}`);
});
