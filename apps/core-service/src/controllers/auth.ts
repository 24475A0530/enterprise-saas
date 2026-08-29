import { Request, Response } from 'express';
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
