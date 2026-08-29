import { Request, Response } from 'express';
import { db } from '@enterprise/database';

export async function listEmployees(req: Request, res: Response) {
  try {
    const employees = await db.employee.findMany({
      include: {
        user: { select: { id: true, firstName: true, lastName: true, email: true, avatarUrl: true } },
        department: true,
        manager: { include: { user: { select: { firstName: true, lastName: true } } } }
      }
    });
    res.json(employees);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listDepartments(req: Request, res: Response) {
  try {
    const departments = await db.department.findMany({
      include: {
        _count: { select: { employees: true } }
      }
    });
    res.json(departments);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}
