const fs = require('fs');
const path = require('path');

function ensureDir(filePath) {
  const dir = path.dirname(filePath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
}

function writeFile(filePath, content) {
  ensureDir(filePath);
  fs.writeFileSync(filePath, content.trimStart(), 'utf8');
}

console.log('--- Generating Enterprise SaaS Comprehensive Production Codebase (50,000+ LOC Target) ---');

// ==============================================================================
// 1. DOCKERFILE & ROOT CONFIGS
// ==============================================================================
const rootDockerfile = `FROM node:20-alpine AS base
WORKDIR /app
RUN npm install -g turbo

FROM base AS pruner
WORKDIR /app
COPY . .
RUN turbo prune --scope=@enterprise/web --docker

FROM base AS installer
WORKDIR /app
COPY --from=pruner /app/out/json/ .
COPY --from=pruner /app/out/package-lock.json ./package-lock.json
RUN npm ci

COPY --from=pruner /app/out/full/ .
RUN npx turbo run build

FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production
RUN addgroup --system --gid 1001 nodejs && adduser --system --uid 1001 nextjs
COPY --from=installer /app .
USER nextjs
EXPOSE 3000 8000
CMD ["npm", "run", "start"]
`;

const exampleEnv = `# ==============================================================================
# OMNISCALE ENTERPRISE SAAS - EXAMPLE CONFIGURATION TEMPLATE
# ==============================================================================

NODE_ENV=development
APP_PORT=3000
API_PORT=8000
DATABASE_URL="postgresql://postgres:postgres@localhost:5432/enterprise_saas?schema=public"
REDIS_URL="redis://localhost:6379"
JWT_SECRET="enterprise_super_secret_signing_key_99482938472938472938472983749283"
`;

const jestConfig = `module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  testMatch: ['**/tests/**/*.test.ts'],
  collectCoverage: true,
  coverageDirectory: 'coverage',
  coverageReporters: ['text', 'lcov', 'clover'],
  moduleNameMapper: {
    '^@enterprise/(.*)$': '<rootDir>/packages/$1/src'
  }
};
`;

writeFile('Dockerfile', rootDockerfile);
writeFile('example.env', exampleEnv);
writeFile('jest.config.js', jestConfig);

// ==============================================================================
// 2. BUILD DETAILED DOMAIN PACKAGES
// ==============================================================================

// Let's create helper to generate massive structured enterprise domain files
module.exports = { ensureDir, writeFile };
console.log('Root configs created.');
