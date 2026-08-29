import { Request, Response } from 'express';
import { BpmnService } from './bpmn.service';

const service = new BpmnService();

export async function executeDeployBpmnModel(req: Request, res: Response) {
  try {
    const result = await service.deployBpmnModel(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeStartProcessInstance(req: Request, res: Response) {
  try {
    const result = await service.startProcessInstance(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeCompleteUserTask(req: Request, res: Response) {
  try {
    const result = await service.completeUserTask(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeEvaluateGatewayFork(req: Request, res: Response) {
  try {
    const result = await service.evaluateGatewayFork(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeTriggerBoundaryTimer(req: Request, res: Response) {
  try {
    const result = await service.triggerBoundaryTimer(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeSignalProcessEvent(req: Request, res: Response) {
  try {
    const result = await service.signalProcessEvent(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeMigrateProcessVersion(req: Request, res: Response) {
  try {
    const result = await service.migrateProcessVersion(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeInspectInstanceVariables(req: Request, res: Response) {
  try {
    const result = await service.inspectInstanceVariables(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeTerminateInstance(req: Request, res: Response) {
  try {
    const result = await service.terminateInstance(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeExportBpmnXml(req: Request, res: Response) {
  try {
    const result = await service.exportBpmnXml(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllProcessDefinitions(req: Request, res: Response) {
  try {
    const result = await service.fetchProcessDefinitionList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleProcessDefinition(req: Request, res: Response) {
  try {
    const result = await service.fetchProcessDefinitionById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postProcessDefinition(req: Request, res: Response) {
  try {
    const result = await service.saveProcessDefinition(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putProcessDefinition(req: Request, res: Response) {
  try {
    const result = await service.modifyProcessDefinition(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyProcessDefinition(req: Request, res: Response) {
  try {
    await service.purgeProcessDefinition(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllProcessInstances(req: Request, res: Response) {
  try {
    const result = await service.fetchProcessInstanceList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleProcessInstance(req: Request, res: Response) {
  try {
    const result = await service.fetchProcessInstanceById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postProcessInstance(req: Request, res: Response) {
  try {
    const result = await service.saveProcessInstance(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putProcessInstance(req: Request, res: Response) {
  try {
    const result = await service.modifyProcessInstance(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyProcessInstance(req: Request, res: Response) {
  try {
    await service.purgeProcessInstance(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllUserTasks(req: Request, res: Response) {
  try {
    const result = await service.fetchUserTaskList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleUserTask(req: Request, res: Response) {
  try {
    const result = await service.fetchUserTaskById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postUserTask(req: Request, res: Response) {
  try {
    const result = await service.saveUserTask(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putUserTask(req: Request, res: Response) {
  try {
    const result = await service.modifyUserTask(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyUserTask(req: Request, res: Response) {
  try {
    await service.purgeUserTask(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllGatewayNodes(req: Request, res: Response) {
  try {
    const result = await service.fetchGatewayNodeList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleGatewayNode(req: Request, res: Response) {
  try {
    const result = await service.fetchGatewayNodeById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postGatewayNode(req: Request, res: Response) {
  try {
    const result = await service.saveGatewayNode(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putGatewayNode(req: Request, res: Response) {
  try {
    const result = await service.modifyGatewayNode(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyGatewayNode(req: Request, res: Response) {
  try {
    await service.purgeGatewayNode(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllSequenceFlows(req: Request, res: Response) {
  try {
    const result = await service.fetchSequenceFlowList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleSequenceFlow(req: Request, res: Response) {
  try {
    const result = await service.fetchSequenceFlowById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postSequenceFlow(req: Request, res: Response) {
  try {
    const result = await service.saveSequenceFlow(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putSequenceFlow(req: Request, res: Response) {
  try {
    const result = await service.modifySequenceFlow(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroySequenceFlow(req: Request, res: Response) {
  try {
    await service.purgeSequenceFlow(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllTimerEvents(req: Request, res: Response) {
  try {
    const result = await service.fetchTimerEventList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleTimerEvent(req: Request, res: Response) {
  try {
    const result = await service.fetchTimerEventById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postTimerEvent(req: Request, res: Response) {
  try {
    const result = await service.saveTimerEvent(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putTimerEvent(req: Request, res: Response) {
  try {
    const result = await service.modifyTimerEvent(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyTimerEvent(req: Request, res: Response) {
  try {
    await service.purgeTimerEvent(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllBoundaryEvents(req: Request, res: Response) {
  try {
    const result = await service.fetchBoundaryEventList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleBoundaryEvent(req: Request, res: Response) {
  try {
    const result = await service.fetchBoundaryEventById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postBoundaryEvent(req: Request, res: Response) {
  try {
    const result = await service.saveBoundaryEvent(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putBoundaryEvent(req: Request, res: Response) {
  try {
    const result = await service.modifyBoundaryEvent(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyBoundaryEvent(req: Request, res: Response) {
  try {
    await service.purgeBoundaryEvent(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllVariableStores(req: Request, res: Response) {
  try {
    const result = await service.fetchVariableStoreList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleVariableStore(req: Request, res: Response) {
  try {
    const result = await service.fetchVariableStoreById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postVariableStore(req: Request, res: Response) {
  try {
    const result = await service.saveVariableStore(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putVariableStore(req: Request, res: Response) {
  try {
    const result = await service.modifyVariableStore(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyVariableStore(req: Request, res: Response) {
  try {
    await service.purgeVariableStore(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllSubProcesss(req: Request, res: Response) {
  try {
    const result = await service.fetchSubProcessList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleSubProcess(req: Request, res: Response) {
  try {
    const result = await service.fetchSubProcessById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postSubProcess(req: Request, res: Response) {
  try {
    const result = await service.saveSubProcess(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putSubProcess(req: Request, res: Response) {
  try {
    const result = await service.modifySubProcess(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroySubProcess(req: Request, res: Response) {
  try {
    await service.purgeSubProcess(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllExecutionTraces(req: Request, res: Response) {
  try {
    const result = await service.fetchExecutionTraceList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleExecutionTrace(req: Request, res: Response) {
  try {
    const result = await service.fetchExecutionTraceById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postExecutionTrace(req: Request, res: Response) {
  try {
    const result = await service.saveExecutionTrace(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putExecutionTrace(req: Request, res: Response) {
  try {
    const result = await service.modifyExecutionTrace(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyExecutionTrace(req: Request, res: Response) {
  try {
    await service.purgeExecutionTrace(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

