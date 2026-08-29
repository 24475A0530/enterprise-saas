import { Request, Response } from 'express';
import { WorkflowsService } from './workflows.service';

const service = new WorkflowsService();

export async function handleEvaluateRules(req: Request, res: Response) {
  try {
    const result = await service.evaluateRules(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleExecuteWorkflow(req: Request, res: Response) {
  try {
    const result = await service.executeWorkflow(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleRetryFailedStep(req: Request, res: Response) {
  try {
    const result = await service.retryFailedStep(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleTriggerWebhook(req: Request, res: Response) {
  try {
    const result = await service.triggerWebhook(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handlePauseWorkflow(req: Request, res: Response) {
  try {
    const result = await service.pauseWorkflow(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleExportWorkflowJson(req: Request, res: Response) {
  try {
    const result = await service.exportWorkflowJson(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleValidateWorkflowGraph(req: Request, res: Response) {
  try {
    const result = await service.validateWorkflowGraph(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleCloneWorkflowTemplate(req: Request, res: Response) {
  try {
    const result = await service.cloneWorkflowTemplate(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleScheduleTrigger(req: Request, res: Response) {
  try {
    const result = await service.scheduleTrigger(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleRollbackFailedExecution(req: Request, res: Response) {
  try {
    const result = await service.rollbackFailedExecution(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listWorkflows(req: Request, res: Response) {
  try {
    const result = await service.getWorkflowList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getWorkflow(req: Request, res: Response) {
  try {
    const result = await service.getWorkflowDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createWorkflow(req: Request, res: Response) {
  try {
    const result = await service.createWorkflowRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateWorkflow(req: Request, res: Response) {
  try {
    const result = await service.updateWorkflowRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteWorkflow(req: Request, res: Response) {
  try {
    await service.deleteWorkflowRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listTriggers(req: Request, res: Response) {
  try {
    const result = await service.getTriggerList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getTrigger(req: Request, res: Response) {
  try {
    const result = await service.getTriggerDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createTrigger(req: Request, res: Response) {
  try {
    const result = await service.createTriggerRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateTrigger(req: Request, res: Response) {
  try {
    const result = await service.updateTriggerRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteTrigger(req: Request, res: Response) {
  try {
    await service.deleteTriggerRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listConditions(req: Request, res: Response) {
  try {
    const result = await service.getConditionList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getCondition(req: Request, res: Response) {
  try {
    const result = await service.getConditionDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createCondition(req: Request, res: Response) {
  try {
    const result = await service.createConditionRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateCondition(req: Request, res: Response) {
  try {
    const result = await service.updateConditionRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteCondition(req: Request, res: Response) {
  try {
    await service.deleteConditionRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listActions(req: Request, res: Response) {
  try {
    const result = await service.getActionList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getAction(req: Request, res: Response) {
  try {
    const result = await service.getActionDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createAction(req: Request, res: Response) {
  try {
    const result = await service.createActionRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateAction(req: Request, res: Response) {
  try {
    const result = await service.updateActionRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteAction(req: Request, res: Response) {
  try {
    await service.deleteActionRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listExecutions(req: Request, res: Response) {
  try {
    const result = await service.getExecutionList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getExecution(req: Request, res: Response) {
  try {
    const result = await service.getExecutionDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createExecution(req: Request, res: Response) {
  try {
    const result = await service.createExecutionRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateExecution(req: Request, res: Response) {
  try {
    const result = await service.updateExecutionRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteExecution(req: Request, res: Response) {
  try {
    await service.deleteExecutionRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listStepLogs(req: Request, res: Response) {
  try {
    const result = await service.getStepLogList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getStepLog(req: Request, res: Response) {
  try {
    const result = await service.getStepLogDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createStepLog(req: Request, res: Response) {
  try {
    const result = await service.createStepLogRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateStepLog(req: Request, res: Response) {
  try {
    const result = await service.updateStepLogRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteStepLog(req: Request, res: Response) {
  try {
    await service.deleteStepLogRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listRetryPolicys(req: Request, res: Response) {
  try {
    const result = await service.getRetryPolicyList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getRetryPolicy(req: Request, res: Response) {
  try {
    const result = await service.getRetryPolicyDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createRetryPolicy(req: Request, res: Response) {
  try {
    const result = await service.createRetryPolicyRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateRetryPolicy(req: Request, res: Response) {
  try {
    const result = await service.updateRetryPolicyRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteRetryPolicy(req: Request, res: Response) {
  try {
    await service.deleteRetryPolicyRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listWebhookSinks(req: Request, res: Response) {
  try {
    const result = await service.getWebhookSinkList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getWebhookSink(req: Request, res: Response) {
  try {
    const result = await service.getWebhookSinkDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createWebhookSink(req: Request, res: Response) {
  try {
    const result = await service.createWebhookSinkRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateWebhookSink(req: Request, res: Response) {
  try {
    const result = await service.updateWebhookSinkRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteWebhookSink(req: Request, res: Response) {
  try {
    await service.deleteWebhookSinkRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listScheduledJobs(req: Request, res: Response) {
  try {
    const result = await service.getScheduledJobList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getScheduledJob(req: Request, res: Response) {
  try {
    const result = await service.getScheduledJobDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createScheduledJob(req: Request, res: Response) {
  try {
    const result = await service.createScheduledJobRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateScheduledJob(req: Request, res: Response) {
  try {
    const result = await service.updateScheduledJobRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteScheduledJob(req: Request, res: Response) {
  try {
    await service.deleteScheduledJobRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listEventFilters(req: Request, res: Response) {
  try {
    const result = await service.getEventFilterList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getEventFilter(req: Request, res: Response) {
  try {
    const result = await service.getEventFilterDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createEventFilter(req: Request, res: Response) {
  try {
    const result = await service.createEventFilterRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateEventFilter(req: Request, res: Response) {
  try {
    const result = await service.updateEventFilterRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteEventFilter(req: Request, res: Response) {
  try {
    await service.deleteEventFilterRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

