import { Request, Response } from 'express';
import { db } from '@enterprise/database';

export async function listProjects(req: Request, res: Response) {
  try {
    const projects = await db.project.findMany({
      include: {
        sprints: { where: { isCompleted: false } },
        _count: { select: { tasks: true } }
      }
    });
    res.json(projects);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function createProject(req: Request, res: Response) {
  try {
    const { key, name, description, budget } = req.body;
    const project = await db.project.create({
      data: { key: key.toUpperCase(), name, description, budget }
    });
    res.status(201).json(project);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listTasks(req: Request, res: Response) {
  try {
    const { projectId } = req.params;
    const tasks = await db.task.findMany({
      where: { projectId },
      include: {
        assignedUser: { select: { id: true, firstName: true, lastName: true, avatarUrl: true } },
        sprint: true
      },
      orderBy: { createdAt: 'desc' }
    });
    res.json(tasks);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function updateTaskStatus(req: Request, res: Response) {
  try {
    const { taskId } = req.params;
    const { status } = req.body;
    const task = await db.task.update({
      where: { id: taskId },
      data: { status }
    });
    res.json(task);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}
