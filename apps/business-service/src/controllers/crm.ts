import { Request, Response } from 'express';
import { db } from '@enterprise/database';

export async function listLeads(req: Request, res: Response) {
  try {
    const leads = await db.lead.findMany({
      orderBy: { createdAt: 'desc' },
      include: { assignedUser: { select: { id: true, firstName: true, lastName: true, email: true } } }
    });
    res.json(leads);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function createLead(req: Request, res: Response) {
  try {
    const { firstName, lastName, email, phone, companyName, estimatedValue, notes } = req.body;
    const lead = await db.lead.create({
      data: { firstName, lastName, email, phone, companyName, estimatedValue, notes }
    });
    res.status(201).json(lead);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listDeals(req: Request, res: Response) {
  try {
    const deals = await db.deal.findMany({
      include: {
        stage: true,
        company: true,
        contact: true,
        assignedUser: { select: { id: true, firstName: true, lastName: true } }
      }
    });
    res.json(deals);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}
