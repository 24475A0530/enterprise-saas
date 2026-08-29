// Critical Path Method (CPM) & PERT Analysis Engine for Enterprise Project Ops
export interface ProjectTaskNode {
  id: string;
  duration: number; // in hours or days
  dependencies: string[]; // parent task IDs
  earlyStart?: number;
  earlyFinish?: number;
  lateStart?: number;
  lateFinish?: number;
  slack?: number;
  isCritical?: boolean;
}

export class CriticalPathCalculator {
  public static compute(tasks: ProjectTaskNode[]): { criticalPath: string[]; totalDuration: number; schedule: ProjectTaskNode[] } {
    const taskMap = new Map<string, ProjectTaskNode>();
    tasks.forEach(t => taskMap.set(t.id, { ...t, earlyStart: 0, earlyFinish: 0, lateStart: Infinity, lateFinish: Infinity, slack: 0 }));

    // 1. Forward Pass (Early Start & Early Finish)
    const taskList = Array.from(taskMap.values());
    taskList.forEach(task => {
      if (task.dependencies.length === 0) {
        task.earlyStart = 0;
        task.earlyFinish = task.duration;
      } else {
        const maxEarlyFinish = Math.max(...task.dependencies.map(depId => taskMap.get(depId)?.earlyFinish || 0));
        task.earlyStart = maxEarlyFinish;
        task.earlyFinish = task.earlyStart + task.duration;
      }
    });

    const totalDuration = Math.max(...taskList.map(t => t.earlyFinish || 0));

    // 2. Backward Pass (Late Start & Late Finish)
    const reversed = [...taskList].reverse();
    reversed.forEach(task => {
      const successors = taskList.filter(t => t.dependencies.includes(task.id));
      if (successors.length === 0) {
        task.lateFinish = totalDuration;
        task.lateStart = task.lateFinish - task.duration;
      } else {
        const minLateStart = Math.min(...successors.map(s => s.lateStart || totalDuration));
        task.lateFinish = minLateStart;
        task.lateStart = task.lateFinish - task.duration;
      }

      task.slack = (task.lateFinish || 0) - (task.earlyFinish || 0);
      task.isCritical = Math.abs(task.slack) < 0.001;
    });

    const criticalPath = taskList.filter(t => t.isCritical).map(t => t.id);
    return { criticalPath, totalDuration, schedule: taskList };
  }
}
