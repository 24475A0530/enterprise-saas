import { Request, Response } from 'express';
import { db } from '@enterprise/database';

export async function getOverview(req: Request, res: Response) {
  try {
    const leadCount = await db.lead.count();
    const projectCount = await db.project.count();
    const taskCount = await db.task.count();
    const employeeCount = await db.employee.count();

    res.json({
      metrics: {
        totalLeads: leadCount,
        activeProjects: projectCount,
        openTasks: taskCount,
        headcount: employeeCount,
        arrEstimate: 148500.00,
        mrrGrowth: "+18.4%"
      },
      series: [
        { month: 'Jan', revenue: 10200, users: 45 },
        { month: 'Feb', revenue: 12400, users: 58 },
        { month: 'Mar', revenue: 14800, users: 72 },
        { month: 'Apr', revenue: 17900, users: 95 },
        { month: 'May', revenue: 21500, users: 120 }
      ]
    });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}
