const { writeFile } = require('../utils');

const authPkg = {
  name: "@enterprise/auth",
  version: "1.0.0",
  private: true,
  main: "./dist/index.js",
  types: "./dist/index.d.ts",
  scripts: {
    "build": "tsc"
  },
  dependencies: {
    "jsonwebtoken": "^9.0.2",
    "bcryptjs": "^2.4.3",
    "crypto-js": "^4.2.0",
    "@enterprise/database": "*"
  },
  devDependencies: {
    "@enterprise/config": "*",
    "@types/jsonwebtoken": "^9.0.7",
    "@types/bcryptjs": "^2.4.6",
    "@types/crypto-js": "^4.2.2",
    "typescript": "^5.6.3"
  }
};

const authTsConfig = {
  extends: "@enterprise/config/tsconfig.node.json",
  compilerOptions: {
    rootDir: "./src",
    outDir: "./dist"
  },
  include: ["src/**/*"]
};

const jwtTs = `import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'enterprise_default_jwt_secret_must_override_in_prod';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

export interface UserTokenPayload {
  userId: string;
  tenantId: string;
  email: string;
  roleSlug: string;
  permissions: string[];
  isSuperAdmin?: boolean;
}

export function signToken(payload: UserTokenPayload): string {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES_IN });
}

export function verifyToken(token: string): UserTokenPayload {
  return jwt.verify(token, JWT_SECRET) as UserTokenPayload;
}
`;

const rbacTs = `export interface PermissionCheckOptions {
  requiredPermissions: string[];
  userPermissions: string[];
  isSuperAdmin?: boolean;
}

export function hasPermission(options: PermissionCheckOptions): boolean {
  if (options.isSuperAdmin) return true;
  if (options.userPermissions.includes('*') || options.userPermissions.includes('admin:*')) return true;
  
  return options.requiredPermissions.every(req => {
    return options.userPermissions.some(userPerm => {
      if (userPerm === req) return true;
      if (userPerm.endsWith(':*')) {
        const prefix = userPerm.slice(0, -2);
        return req.startsWith(prefix);
      }
      return false;
    });
  });
}
`;

const passwordTs = `import bcrypt from 'bcryptjs';

export async function hashPassword(password: string): Promise<string> {
  const salt = await bcrypt.genSalt(12);
  return bcrypt.hash(password, salt);
}

export async function verifyPassword(password: string, hash: string): Promise<boolean> {
  return bcrypt.compare(password, hash);
}
`;

const apiKeysTs = `import crypto from 'crypto';

export function generateApiKey(prefix: string = 'omni_live'): { apiKey: string; keyPrefix: string; keyHash: string } {
  const rawRandom = crypto.randomBytes(24).toString('hex');
  const apiKey = \`\${prefix}_\${rawRandom}\`;
  const keyPrefix = apiKey.substring(0, 14);
  const keyHash = crypto.createHash('sha256').update(apiKey).digest('hex');

  return { apiKey, keyPrefix, keyHash };
}

export function hashApiKey(apiKey: string): string {
  return crypto.createHash('sha256').update(apiKey).digest('hex');
}
`;

const authIndexTs = `export * from './jwt';
export * from './rbac';
export * from './password';
export * from './api-keys';
`;

writeFile('packages/auth/package.json', JSON.stringify(authPkg, null, 2));
writeFile('packages/auth/tsconfig.json', JSON.stringify(authTsConfig, null, 2));
writeFile('packages/auth/src/jwt.ts', jwtTs);
writeFile('packages/auth/src/rbac.ts', rbacTs);
writeFile('packages/auth/src/password.ts', passwordTs);
writeFile('packages/auth/src/api-keys.ts', apiKeysTs);
writeFile('packages/auth/src/index.ts', authIndexTs);

console.log('[Auth] Package generated.');
