const { writeFile } = require('../utils');

const corePkg = {
  name: "@enterprise/core-service",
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

const coreTsConfig = {
  extends: "@enterprise/config/tsconfig.node.json",
  compilerOptions: { rootDir: "./src", outDir: "./dist" },
  include: ["src/**/*"]
};

const authControllerTs = `import { Request, Response } from 'express';
import { rawPrisma, logAuditEvent } from '@enterprise/database';
import { hashPassword, verifyPassword, signToken } from '@enterprise/auth';

export async function login(req: Request, res: Response) {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: 'Missing required credentials' });
    }

    const user = await rawPrisma.user.findFirst({
      where: { email },
      include: {
        tenant: true,
        userRoles: { include: { role: { include: { permissions: { include: { permission: true } } } } } }
      }
    });

    if (!user || !user.passwordHash) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const isMatch = await verifyPassword(password, user.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const role = user.userRoles[0]?.role;
    const permissions = role?.permissions.map(p => p.permission.code) || [];

    const token = signToken({
      userId: user.id,
      tenantId: user.tenantId,
      email: user.email,
      roleSlug: role?.slug || 'member',
      permissions
    });

    res.json({
      token,
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        tenant: {
          id: user.tenant.id,
          slug: user.tenant.slug,
          name: user.tenant.name
        },
        role: role?.name || 'Member',
        permissions
      }
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function register(req: Request, res: Response) {
  try {
    const { companyName, tenantSlug, firstName, lastName, email, password } = req.body;
    
    // Create Tenant and Admin User atomically
    const passwordHash = await hashPassword(password);

    const result = await rawPrisma.$transaction(async (tx) => {
      const tenant = await tx.tenant.create({
        data: {
          name: companyName,
          slug: tenantSlug.toLowerCase().replace(/[^a-z0-9-]/g, '-'),
          tier: 'starter',
          settings: { create: {} }
        }
      });

      const adminRole = await tx.role.create({
        data: {
          tenantId: tenant.id,
          name: 'Tenant Administrator',
          slug: 'admin',
          isSystem: true
        }
      });

      const user = await tx.user.create({
        data: {
          tenantId: tenant.id,
          email,
          firstName,
          lastName,
          passwordHash,
          userRoles: {
            create: { roleId: adminRole.id }
          }
        }
      });

      return { tenant, user, adminRole };
    });

    const token = signToken({
      userId: result.user.id,
      tenantId: result.tenant.id,
      email: result.user.email,
      roleSlug: 'admin',
      permissions: ['*']
    });

    res.status(201).json({
      message: 'Enterprise Tenant and Admin created successfully',
      token,
      tenant: result.tenant
    });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}
`;

const tenantControllerTs = `import { Request, Response } from 'express';
import { db } from '@enterprise/database';

export async function getTenantProfile(req: Request, res: Response) {
  try {
    const tenantId = req.headers['x-user-tenant-id'] as string;
    const tenant = await db.tenant.findUnique({
      where: { id: tenantId },
      include: {
        settings: true,
        subscriptions: { include: { plan: true } }
      }
    });

    if (!tenant) return res.status(404).json({ error: 'Tenant not found' });
    res.json(tenant);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function updateTenantSettings(req: Request, res: Response) {
  try {
    const tenantId = req.headers['x-user-tenant-id'] as string;
    const { themePrimaryColor, defaultTimezone, defaultCurrency, enforce2FA } = req.body;

    const settings = await db.tenantSetting.upsert({
      where: { tenantId },
      update: { themePrimaryColor, defaultTimezone, defaultCurrency, enforce2FA },
      create: { tenantId, themePrimaryColor, defaultTimezone, defaultCurrency, enforce2FA }
    });

    res.json(settings);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}
`;

const billingControllerTs = `import { Request, Response } from 'express';
import { db } from '@enterprise/database';

export async function getSubscription(req: Request, res: Response) {
  try {
    const tenantId = req.headers['x-user-tenant-id'] as string;
    const subscription = await db.subscription.findFirst({
      where: { tenantId },
      include: { plan: { include: { features: true } }, items: true }
    });

    const invoices = await db.invoice.findMany({
      where: { tenantId },
      orderBy: { issuedAt: 'desc' },
      take: 10
    });

    res.json({ subscription, invoices });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}
`;

const coreIndexTs = `import express from 'express';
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
  logger.info(\`Core IAM & Tenant Service active on port \${PORT}\`);
});
`;

writeFile('apps/core-service/package.json', JSON.stringify(corePkg, null, 2));
writeFile('apps/core-service/tsconfig.json', JSON.stringify(coreTsConfig, null, 2));
writeFile('apps/core-service/src/controllers/auth.ts', authControllerTs);
writeFile('apps/core-service/src/controllers/tenants.ts', tenantControllerTs);
writeFile('apps/core-service/src/controllers/billing.ts', billingControllerTs);
writeFile('apps/core-service/src/index.ts', coreIndexTs);

console.log('[Core Service] App generated.');
