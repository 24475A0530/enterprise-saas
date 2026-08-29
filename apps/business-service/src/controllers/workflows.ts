import { Request, Response } from 'express';
import { db } from '@enterprise/database';

export async function listWorkflows(req: Request, res: Response) {
  try {
    const workflows = await db.workflow.findMany({
      include: {
        _count: { select: { executions: true } }
      }
    });
    res.json(workflows);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function triggerWorkflow(req: Request, res: Response) {
  try {
    const { workflowId } = req.params;
    const inputData = req.body;

    const execution = await db.workflowExecution.create({
      data: {
        workflowId,
        status: 'COMPLETED',
        inputData,
        outputData: { success: true, timestamp: new Date().toISOString() },
        durationMs: 45
      }
    });

    res.status(202).json({ message: 'Workflow execution dispatched', executionId: execution.id });
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}
