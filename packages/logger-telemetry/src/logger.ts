import winston from 'winston';

const { combine, timestamp, printf, colorize, json } = winston.format;

const logFormat = printf(({ level, message, timestamp, tenantId, requestId, ...meta }) => {
  return `[${timestamp}] [${level}] ${tenantId ? `[Tenant: ${tenantId}] ` : ''}${requestId ? `[Req: ${requestId}] ` : ''}${message} ${Object.keys(meta).length ? JSON.stringify(meta) : ''}`;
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
    info: (msg: string, meta?: any) => logger.info(`[${scope}] ${msg}`, { tenantId, ...meta }),
    error: (msg: string, meta?: any) => logger.error(`[${scope}] ${msg}`, { tenantId, ...meta }),
    warn: (msg: string, meta?: any) => logger.warn(`[${scope}] ${msg}`, { tenantId, ...meta }),
    debug: (msg: string, meta?: any) => logger.debug(`[${scope}] ${msg}`, { tenantId, ...meta }),
  };
}
