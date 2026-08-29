import { Request, Response } from 'express';
import { ProjectsService } from './projects.service';

const service = new ProjectsService();

export async function handleStartSprint(req: Request, res: Response) {
  try {
    const result = await service.startSprint(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleCloseSprint(req: Request, res: Response) {
  try {
    const result = await service.closeSprint(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleCalculateVelocity(req: Request, res: Response) {
  try {
    const result = await service.calculateVelocity(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleComputeCriticalPath(req: Request, res: Response) {
  try {
    const result = await service.computeCriticalPath(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleLogTime(req: Request, res: Response) {
  try {
    const result = await service.logTime(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleReorderBacklog(req: Request, res: Response) {
  try {
    const result = await service.reorderBacklog(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleEstimateStoryPoints(req: Request, res: Response) {
  try {
    const result = await service.estimateStoryPoints(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleLinkDependencies(req: Request, res: Response) {
  try {
    const result = await service.linkDependencies(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleGenerateBurnDown(req: Request, res: Response) {
  try {
    const result = await service.generateBurnDown(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleArchiveCompletedSprints(req: Request, res: Response) {
  try {
    const result = await service.archiveCompletedSprints(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listProjects(req: Request, res: Response) {
  try {
    const result = await service.getProjectList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getProject(req: Request, res: Response) {
  try {
    const result = await service.getProjectDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createProject(req: Request, res: Response) {
  try {
    const result = await service.createProjectRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateProject(req: Request, res: Response) {
  try {
    const result = await service.updateProjectRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteProject(req: Request, res: Response) {
  try {
    await service.deleteProjectRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listSprints(req: Request, res: Response) {
  try {
    const result = await service.getSprintList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getSprint(req: Request, res: Response) {
  try {
    const result = await service.getSprintDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createSprint(req: Request, res: Response) {
  try {
    const result = await service.createSprintRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateSprint(req: Request, res: Response) {
  try {
    const result = await service.updateSprintRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteSprint(req: Request, res: Response) {
  try {
    await service.deleteSprintRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listTasks(req: Request, res: Response) {
  try {
    const result = await service.getTaskList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getTask(req: Request, res: Response) {
  try {
    const result = await service.getTaskDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createTask(req: Request, res: Response) {
  try {
    const result = await service.createTaskRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateTask(req: Request, res: Response) {
  try {
    const result = await service.updateTaskRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteTask(req: Request, res: Response) {
  try {
    await service.deleteTaskRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listMilestones(req: Request, res: Response) {
  try {
    const result = await service.getMilestoneList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getMilestone(req: Request, res: Response) {
  try {
    const result = await service.getMilestoneDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createMilestone(req: Request, res: Response) {
  try {
    const result = await service.createMilestoneRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateMilestone(req: Request, res: Response) {
  try {
    const result = await service.updateMilestoneRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteMilestone(req: Request, res: Response) {
  try {
    await service.deleteMilestoneRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listTimeEntrys(req: Request, res: Response) {
  try {
    const result = await service.getTimeEntryList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getTimeEntry(req: Request, res: Response) {
  try {
    const result = await service.getTimeEntryDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createTimeEntry(req: Request, res: Response) {
  try {
    const result = await service.createTimeEntryRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateTimeEntry(req: Request, res: Response) {
  try {
    const result = await service.updateTimeEntryRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteTimeEntry(req: Request, res: Response) {
  try {
    await service.deleteTimeEntryRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listDependencys(req: Request, res: Response) {
  try {
    const result = await service.getDependencyList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getDependency(req: Request, res: Response) {
  try {
    const result = await service.getDependencyDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createDependency(req: Request, res: Response) {
  try {
    const result = await service.createDependencyRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateDependency(req: Request, res: Response) {
  try {
    const result = await service.updateDependencyRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteDependency(req: Request, res: Response) {
  try {
    await service.deleteDependencyRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listEpics(req: Request, res: Response) {
  try {
    const result = await service.getEpicList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getEpic(req: Request, res: Response) {
  try {
    const result = await service.getEpicDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createEpic(req: Request, res: Response) {
  try {
    const result = await service.createEpicRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateEpic(req: Request, res: Response) {
  try {
    const result = await service.updateEpicRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteEpic(req: Request, res: Response) {
  try {
    await service.deleteEpicRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listKanbanColumns(req: Request, res: Response) {
  try {
    const result = await service.getKanbanColumnList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getKanbanColumn(req: Request, res: Response) {
  try {
    const result = await service.getKanbanColumnDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createKanbanColumn(req: Request, res: Response) {
  try {
    const result = await service.createKanbanColumnRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateKanbanColumn(req: Request, res: Response) {
  try {
    const result = await service.updateKanbanColumnRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteKanbanColumn(req: Request, res: Response) {
  try {
    await service.deleteKanbanColumnRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listIssueLabels(req: Request, res: Response) {
  try {
    const result = await service.getIssueLabelList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getIssueLabel(req: Request, res: Response) {
  try {
    const result = await service.getIssueLabelDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createIssueLabel(req: Request, res: Response) {
  try {
    const result = await service.createIssueLabelRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateIssueLabel(req: Request, res: Response) {
  try {
    const result = await service.updateIssueLabelRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteIssueLabel(req: Request, res: Response) {
  try {
    await service.deleteIssueLabelRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listProjectReleases(req: Request, res: Response) {
  try {
    const result = await service.getProjectReleaseList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getProjectRelease(req: Request, res: Response) {
  try {
    const result = await service.getProjectReleaseDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createProjectRelease(req: Request, res: Response) {
  try {
    const result = await service.createProjectReleaseRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateProjectRelease(req: Request, res: Response) {
  try {
    const result = await service.updateProjectReleaseRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteProjectRelease(req: Request, res: Response) {
  try {
    await service.deleteProjectReleaseRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

