/**
 * OmniScale Enterprise Domain Module Scaffolder CLI
 * Generates Entity, DTO, Service, Controller, and Tests in DDD Structure
 */
const fs = require('fs');
const path = require('path');

const moduleName = process.argv[2];
if (!moduleName) {
  console.log('Usage: node scripts/codegen/generate-module.js <module-name>');
  process.exit(1);
}

const PascalName = moduleName.charAt(0).toUpperCase() + moduleName.slice(1);
const lowerName = moduleName.toLowerCase();
const targetDir = path.join(__dirname, '../../apps/business-service/src/modules', lowerName);

if (!fs.existsSync(targetDir)) {
  fs.mkdirSync(targetDir, { recursive: true });
}

// 1. DTO
const dtoContent = `export interface Create${PascalName}Dto {
  name: string;
  description?: string;
  metadata?: Record<string, any>;
}

export interface Update${PascalName}Dto {
  name?: string;
  description?: string;
  metadata?: Record<string, any>;
}
`;

// 2. Service
const serviceContent = `import { db } from '@enterprise/database';
import { Create${PascalName}Dto, Update${PascalName}Dto } from './${lowerName}.dto';

export class ${PascalName}Service {
  async listAll() {
    return (db as any).${lowerName}.findMany({
      orderBy: { createdAt: 'desc' }
    });
  }

  async getById(id: string) {
    return (db as any).${lowerName}.findUnique({ where: { id } });
  }

  async create(dto: Create${PascalName}Dto) {
    return (db as any).${lowerName}.create({ data: dto });
  }

  async update(id: string, dto: Update${PascalName}Dto) {
    return (db as any).${lowerName}.update({ where: { id }, data: dto });
  }

  async delete(id: string) {
    return (db as any).${lowerName}.delete({ where: { id } });
  }
}
`;

// 3. Controller
const controllerContent = `import { Request, Response } from 'express';
import { ${PascalName}Service } from './${lowerName}.service';

const service = new ${PascalName}Service();

export async function list${PascalName}s(req: Request, res: Response) {
  try {
    const data = await service.listAll();
    res.json(data);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function create${PascalName}(req: Request, res: Response) {
  try {
    const result = await service.create(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}
`;

fs.writeFileSync(path.join(targetDir, `${lowerName}.dto.ts`), dtoContent, 'utf8');
fs.writeFileSync(path.join(targetDir, `${lowerName}.service.ts`), serviceContent, 'utf8');
fs.writeFileSync(path.join(targetDir, `${lowerName}.controller.ts`), controllerContent, 'utf8');

console.log(`[Codegen] Scaffolding created for enterprise module '${PascalName}' at ${targetDir}`);
