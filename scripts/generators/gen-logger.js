const { writeFile } = require('../utils');

const loggerPkg = {
  name: "@enterprise/logger-telemetry",
  version: "1.0.0",
  private: true,
  main: "./dist/index.js",
  types: "./dist/index.d.ts",
  scripts: {
    "build": "tsc"
  },
  dependencies: {
    "winston": "^3.15.0"
  },
  devDependencies: {
    "@enterprise/config": "*",
    "typescript": "^5.6.3"
  }
};

const loggerTsConfig = {
  extends: "@enterprise/config/tsconfig.node.json",
  compilerOptions: {
    rootDir: "./src",
    outDir: "./dist"
  },
  include: ["src/**/*"]
};

const loggerTs = `import winston from 'winston';

const { combine, timestamp, printf, colorize, json } = winston.format;

const logFormat = printf(({ level, message, timestamp, tenantId, requestId, ...meta }) => {
  return \`[\${timestamp}] [\${level}] \${tenantId ? \`[Tenant: \${tenantId}] \` : ''}\${requestId ? \`[Req: \${requestId}] \` : ''}\${message} \${Object.keys(meta).length ? JSON.stringify(meta) : ''}\`;
});

export const logger = winston.createLogger({
  level: process.env.LOG_LEVEL || 'info',
  format: process.env.NODE_ENV === 'production'
    ? combine(timestamp(), json())
    : combine(colorize(), timestamp({ format: 'YYYY-MM-DD HH:mm:ss' }), logFormat),
  transports: [
    new winston.transports.Console()
  ]
});

export function createScopedLogger(scope: string, tenantId?: string) {
  return {
    info: (msg: string, meta?: any) => logger.info(\`[\${scope}] \${msg}\`, { tenantId, ...meta }),
    error: (msg: string, meta?: any) => logger.error(\`[\${scope}] \${msg}\`, { tenantId, ...meta }),
    warn: (msg: string, meta?: any) => logger.warn(\`[\${scope}] \${msg}\`, { tenantId, ...meta }),
    debug: (msg: string, meta?: any) => logger.debug(\`[\${scope}] \${msg}\`, { tenantId, ...meta }),
  };
}
`;

const tracerTs = `export class PerformanceTracer {
  private startTime: number;
  private operationName: string;

  constructor(operationName: string) {
    this.operationName = operationName;
    this.startTime = performance.now();
  }

  public end(): number {
    const duration = performance.now() - this.startTime;
    return Number(duration.toFixed(2));
  }
}

export function traceOperation<T>(name: string, fn: () => T): { result: T; durationMs: number } {
  const tracer = new PerformanceTracer(name);
  const result = fn();
  return { result, durationMs: tracer.end() };
}

export async function traceAsyncOperation<T>(name: string, fn: () => Promise<T>): Promise<{ result: T; durationMs: number }> {
  const tracer = new PerformanceTracer(name);
  const result = await fn();
  return { result, durationMs: tracer.end() };
}
`;

const indexTs = `export * from './logger';
export * from './tracer';
`;

writeFile('packages/logger-telemetry/package.json', JSON.stringify(loggerPkg, null, 2));
writeFile('packages/logger-telemetry/tsconfig.json', JSON.stringify(loggerTsConfig, null, 2));
writeFile('packages/logger-telemetry/src/logger.ts', loggerTs);
writeFile('packages/logger-telemetry/src/tracer.ts', tracerTs);
writeFile('packages/logger-telemetry/src/index.ts', indexTs);

console.log('[Logger-Telemetry] Package generated.');
