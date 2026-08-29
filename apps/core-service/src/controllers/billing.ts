import { Request, Response } from 'express';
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
