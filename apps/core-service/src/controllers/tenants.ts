import { Request, Response } from 'express';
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
