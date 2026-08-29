import { Request, Response } from 'express';
import { HrmsService } from './hrms.service';

const service = new HrmsService();

export async function handleApproveLeave(req: Request, res: Response) {
  try {
    const result = await service.approveLeave(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleRejectLeave(req: Request, res: Response) {
  try {
    const result = await service.rejectLeave(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleCalculateAccruals(req: Request, res: Response) {
  try {
    const result = await service.calculateAccruals(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleBuildOrgTree(req: Request, res: Response) {
  try {
    const result = await service.buildOrgTree(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleProcessPayrollRun(req: Request, res: Response) {
  try {
    const result = await service.processPayrollRun(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleSubmitAppraisal(req: Request, res: Response) {
  try {
    const result = await service.submitAppraisal(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleCheckInAttendance(req: Request, res: Response) {
  try {
    const result = await service.checkInAttendance(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleOnboardEmployee(req: Request, res: Response) {
  try {
    const result = await service.onboardEmployee(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleOffboardEmployee(req: Request, res: Response) {
  try {
    const result = await service.offboardEmployee(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleExportHrmsSummary(req: Request, res: Response) {
  try {
    const result = await service.exportHrmsSummary(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listEmployees(req: Request, res: Response) {
  try {
    const result = await service.getEmployeeList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getEmployee(req: Request, res: Response) {
  try {
    const result = await service.getEmployeeDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createEmployee(req: Request, res: Response) {
  try {
    const result = await service.createEmployeeRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateEmployee(req: Request, res: Response) {
  try {
    const result = await service.updateEmployeeRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteEmployee(req: Request, res: Response) {
  try {
    await service.deleteEmployeeRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listDepartments(req: Request, res: Response) {
  try {
    const result = await service.getDepartmentList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getDepartment(req: Request, res: Response) {
  try {
    const result = await service.getDepartmentDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createDepartment(req: Request, res: Response) {
  try {
    const result = await service.createDepartmentRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateDepartment(req: Request, res: Response) {
  try {
    const result = await service.updateDepartmentRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteDepartment(req: Request, res: Response) {
  try {
    await service.deleteDepartmentRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listJobRoles(req: Request, res: Response) {
  try {
    const result = await service.getJobRoleList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getJobRole(req: Request, res: Response) {
  try {
    const result = await service.getJobRoleDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createJobRole(req: Request, res: Response) {
  try {
    const result = await service.createJobRoleRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateJobRole(req: Request, res: Response) {
  try {
    const result = await service.updateJobRoleRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteJobRole(req: Request, res: Response) {
  try {
    await service.deleteJobRoleRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listLeaveRequests(req: Request, res: Response) {
  try {
    const result = await service.getLeaveRequestList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getLeaveRequest(req: Request, res: Response) {
  try {
    const result = await service.getLeaveRequestDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createLeaveRequest(req: Request, res: Response) {
  try {
    const result = await service.createLeaveRequestRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateLeaveRequest(req: Request, res: Response) {
  try {
    const result = await service.updateLeaveRequestRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteLeaveRequest(req: Request, res: Response) {
  try {
    await service.deleteLeaveRequestRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listLeaveBalances(req: Request, res: Response) {
  try {
    const result = await service.getLeaveBalanceList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getLeaveBalance(req: Request, res: Response) {
  try {
    const result = await service.getLeaveBalanceDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createLeaveBalance(req: Request, res: Response) {
  try {
    const result = await service.createLeaveBalanceRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateLeaveBalance(req: Request, res: Response) {
  try {
    const result = await service.updateLeaveBalanceRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteLeaveBalance(req: Request, res: Response) {
  try {
    await service.deleteLeaveBalanceRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listPerformanceReviews(req: Request, res: Response) {
  try {
    const result = await service.getPerformanceReviewList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getPerformanceReview(req: Request, res: Response) {
  try {
    const result = await service.getPerformanceReviewDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createPerformanceReview(req: Request, res: Response) {
  try {
    const result = await service.createPerformanceReviewRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updatePerformanceReview(req: Request, res: Response) {
  try {
    const result = await service.updatePerformanceReviewRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deletePerformanceReview(req: Request, res: Response) {
  try {
    await service.deletePerformanceReviewRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listAttendances(req: Request, res: Response) {
  try {
    const result = await service.getAttendanceList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getAttendance(req: Request, res: Response) {
  try {
    const result = await service.getAttendanceDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createAttendance(req: Request, res: Response) {
  try {
    const result = await service.createAttendanceRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateAttendance(req: Request, res: Response) {
  try {
    const result = await service.updateAttendanceRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteAttendance(req: Request, res: Response) {
  try {
    await service.deleteAttendanceRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listSalaryBands(req: Request, res: Response) {
  try {
    const result = await service.getSalaryBandList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getSalaryBand(req: Request, res: Response) {
  try {
    const result = await service.getSalaryBandDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createSalaryBand(req: Request, res: Response) {
  try {
    const result = await service.createSalaryBandRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateSalaryBand(req: Request, res: Response) {
  try {
    const result = await service.updateSalaryBandRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteSalaryBand(req: Request, res: Response) {
  try {
    await service.deleteSalaryBandRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listBenefitPlans(req: Request, res: Response) {
  try {
    const result = await service.getBenefitPlanList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getBenefitPlan(req: Request, res: Response) {
  try {
    const result = await service.getBenefitPlanDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createBenefitPlan(req: Request, res: Response) {
  try {
    const result = await service.createBenefitPlanRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateBenefitPlan(req: Request, res: Response) {
  try {
    const result = await service.updateBenefitPlanRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteBenefitPlan(req: Request, res: Response) {
  try {
    await service.deleteBenefitPlanRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listOnboardingChecklists(req: Request, res: Response) {
  try {
    const result = await service.getOnboardingChecklistList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getOnboardingChecklist(req: Request, res: Response) {
  try {
    const result = await service.getOnboardingChecklistDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createOnboardingChecklist(req: Request, res: Response) {
  try {
    const result = await service.createOnboardingChecklistRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateOnboardingChecklist(req: Request, res: Response) {
  try {
    const result = await service.updateOnboardingChecklistRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteOnboardingChecklist(req: Request, res: Response) {
  try {
    await service.deleteOnboardingChecklistRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

