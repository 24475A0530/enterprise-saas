const { writeFile } = require('../utils');

const gatewayPkg = {
  name: "@enterprise/api-gateway",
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
    "morgan": "^1.10.0",
    "http-proxy-middleware": "^3.0.3",
    "dotenv": "^16.4.5",
    "@enterprise/auth": "*",
    "@enterprise/logger-telemetry": "*"
  },
  devDependencies: {
    "@enterprise/config": "*",
    "@types/express": "^5.0.0",
    "@types/cors": "^2.8.17",
    "@types/morgan": "^1.9.9",
    "ts-node-dev": "^2.0.0",
    "typescript": "^5.6.3"
  }
};

const gatewayTsConfig = {
  extends: "@enterprise/config/tsconfig.node.json",
  compilerOptions: { rootDir: "./src", outDir: "./dist" },
  include: ["src/**/*"]
};

const serverTs = `import express, { Request, Response, NextFunction } from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import { createProxyMiddleware } from 'http-proxy-middleware';
import { logger } from '@enterprise/logger-telemetry';
import { verifyToken } from '@enterprise/auth';

const app = express();
const PORT = process.env.PORT_API_GATEWAY || 8000;

const CORE_SERVICE_URL = process.env.CORE_SERVICE_URL || 'http://localhost:8001';
const BUSINESS_SERVICE_URL = process.env.BUSINESS_SERVICE_URL || 'http://localhost:8002';

app.use(helmet());
app.use(cors({ origin: true, credentials: true }));
app.use(morgan('combined'));
app.use(express.json());

// Ingress Request-ID & Multi-Tenant Resolver Middleware
app.use((req: Request, res: Response, next: NextFunction) => {
  const requestId = req.headers['x-request-id'] || \`req_\${Date.now()}_\${Math.random().toString(36).substring(7)}\`;
  req.headers['x-request-id'] = requestId as string;
  res.setHeader('x-request-id', requestId as string);

  // Extract Tenant from Subdomain or Header
  const host = req.headers.host || '';
  const subdomain = host.split('.')[0];
  const headerTenant = req.headers['x-tenant-slug'] as string;
  const tenantSlug = headerTenant || (subdomain !== 'localhost' && subdomain !== 'app' ? subdomain : 'acme-corp');
  
  req.headers['x-tenant-slug'] = tenantSlug;
  next();
});

// Authentication Guard Middleware for Protected Routes
function requireAuth(req: Request, res: Response, next: NextFunction) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ error: 'Unauthorized', message: 'Missing or malformed Authorization header' });
  }

  try {
    const token = authHeader.split(' ')[1];
    const decoded = verifyToken(token);
    req.headers['x-user-id'] = decoded.userId;
    req.headers['x-user-tenant-id'] = decoded.tenantId;
    req.headers['x-user-role'] = decoded.roleSlug;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Unauthorized', message: 'Invalid or expired session token' });
  }
}

// Health check endpoint
app.get('/health', (req: Request, res: Response) => {
  res.status(200).json({
    status: 'UP',
    gateway: 'OmniScale Enterprise Ingress API Gateway',
    timestamp: new Date().toISOString(),
    services: {
      core: CORE_SERVICE_URL,
      business: BUSINESS_SERVICE_URL
    }
  });
});

// Route to Core Service (Auth, Tenants, Roles, Billing, Audit)
app.use('/api/v1/auth', createProxyMiddleware({ target: CORE_SERVICE_URL, changeOrigin: true }));
app.use('/api/v1/tenants', requireAuth, createProxyMiddleware({ target: CORE_SERVICE_URL, changeOrigin: true }));
app.use('/api/v1/billing', requireAuth, createProxyMiddleware({ target: CORE_SERVICE_URL, changeOrigin: true }));
app.use('/api/v1/audit-logs', requireAuth, createProxyMiddleware({ target: CORE_SERVICE_URL, changeOrigin: true }));

// Route to Business Domain Service (CRM, Projects, HRMS, Workflows, BI)
app.use('/api/v1/crm', requireAuth, createProxyMiddleware({ target: BUSINESS_SERVICE_URL, changeOrigin: true }));
app.use('/api/v1/projects', requireAuth, createProxyMiddleware({ target: BUSINESS_SERVICE_URL, changeOrigin: true }));
app.use('/api/v1/hrms', requireAuth, createProxyMiddleware({ target: BUSINESS_SERVICE_URL, changeOrigin: true }));
app.use('/api/v1/workflows', requireAuth, createProxyMiddleware({ target: BUSINESS_SERVICE_URL, changeOrigin: true }));
app.use('/api/v1/analytics', requireAuth, createProxyMiddleware({ target: BUSINESS_SERVICE_URL, changeOrigin: true }));

app.listen(PORT, () => {
  logger.info(\`Enterprise API Gateway running on port \${PORT}\`);
});
`;

writeFile('apps/api-gateway/package.json', JSON.stringify(gatewayPkg, null, 2));
writeFile('apps/api-gateway/tsconfig.json', JSON.stringify(gatewayTsConfig, null, 2));
writeFile('apps/api-gateway/src/index.ts', serverTs);

console.log('[API Gateway] App generated.');
