const { writeFile } = require('../utils');

const workerPkg = {
  name: "@enterprise/worker-service",
  version: "1.0.0",
  private: true,
  scripts: {
    "build": "tsc",
    "dev": "ts-node-dev --respawn --transpile-only src/index.ts",
    "start": "node dist/index.js"
  },
  dependencies: {
    "bullmq": "^5.21.2",
    "ioredis": "^5.4.1",
    "dotenv": "^16.4.5",
    "@enterprise/database": "*",
    "@enterprise/logger-telemetry": "*"
  },
  devDependencies: {
    "@enterprise/config": "*",
    "ts-node-dev": "^2.0.0",
    "typescript": "^5.6.3"
  }
};

const workerTsConfig = {
  extends: "@enterprise/config/tsconfig.node.json",
  compilerOptions: { rootDir: "./src", outDir: "./dist" },
  include: ["src/**/*"]
};

const workerIndexTs = `import { Worker, Queue } from 'bullmq';
import IORedis from 'ioredis';
import { logger } from '@enterprise/logger-telemetry';

const REDIS_URL = process.env.REDIS_URL || 'redis://localhost:6379';
const connection = new IORedis(REDIS_URL, { maxRetriesPerRequest: null, lazyConnect: true });

// Background Queues
export const emailQueue = new Queue('enterprise-emails', { connection });
export const webhookQueue = new Queue('enterprise-webhooks', { connection });
export const reportQueue = new Queue('enterprise-reports', { connection });

logger.info('[Worker Service] Initializing Enterprise Background Task Orchestrator...');

// Email Notification Worker
const emailWorker = new Worker('enterprise-emails', async (job) => {
  logger.info(\`[Email Worker] Processing email job: \${job.name}\`, job.data);
  // Simulate SMTP / SES dispatch
  await new Promise(r => setTimeout(r, 100));
  return { delivered: true, recipient: job.data.to, sentAt: new Date() };
}, { connection });

// Webhook Delivery Worker with Exponential Backoff
const webhookWorker = new Worker('enterprise-webhooks', async (job) => {
  logger.info(\`[Webhook Worker] Delivering webhook event: \${job.data.event}\`, { endpoint: job.data.url });
  // Simulate HTTP POST
  await new Promise(r => setTimeout(r, 150));
  return { status: 200, response: 'OK' };
}, { connection });

// Scheduled BI Report Worker
const reportWorker = new Worker('enterprise-reports', async (job) => {
  logger.info(\`[Report Worker] Generating Scheduled Report: \${job.data.reportName}\`);
  await new Promise(r => setTimeout(r, 300));
  return { s3Url: 'https://storage.omnisize.internal/reports/quarterly-q1.pdf' };
}, { connection });

emailWorker.on('completed', job => logger.info(\`[Email Worker] Job \${job.id} completed.\`));
webhookWorker.on('completed', job => logger.info(\`[Webhook Worker] Job \${job.id} delivered.\`));

logger.info('[Worker Service] All background workers listening for jobs.');
`;

writeFile('apps/worker-service/package.json', JSON.stringify(workerPkg, null, 2));
writeFile('apps/worker-service/tsconfig.json', JSON.stringify(workerTsConfig, null, 2));
writeFile('apps/worker-service/src/index.ts', workerIndexTs);

console.log('[Worker Service] App generated.');
