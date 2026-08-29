import { Request, Response } from 'express';
import { AnalyticsService } from './analytics.service';

const service = new AnalyticsService();

export async function handleAggregateRevenue(req: Request, res: Response) {
  try {
    const result = await service.aggregateRevenue(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleComputeCohortRetention(req: Request, res: Response) {
  try {
    const result = await service.computeCohortRetention(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleGenerateExecSummary(req: Request, res: Response) {
  try {
    const result = await service.generateExecSummary(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleExportCsv(req: Request, res: Response) {
  try {
    const result = await service.exportCsv(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleExportPdf(req: Request, res: Response) {
  try {
    const result = await service.exportPdf(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleRefreshWidgets(req: Request, res: Response) {
  try {
    const result = await service.refreshWidgets(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleEvaluateThresholds(req: Request, res: Response) {
  try {
    const result = await service.evaluateThresholds(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleScheduleDailyDigest(req: Request, res: Response) {
  try {
    const result = await service.scheduleDailyDigest(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleQuerySqlDataStore(req: Request, res: Response) {
  try {
    const result = await service.querySqlDataStore(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleRecalculateMtdMetrics(req: Request, res: Response) {
  try {
    const result = await service.recalculateMtdMetrics(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listDashboards(req: Request, res: Response) {
  try {
    const result = await service.getDashboardList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getDashboard(req: Request, res: Response) {
  try {
    const result = await service.getDashboardDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createDashboard(req: Request, res: Response) {
  try {
    const result = await service.createDashboardRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateDashboard(req: Request, res: Response) {
  try {
    const result = await service.updateDashboardRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteDashboard(req: Request, res: Response) {
  try {
    await service.deleteDashboardRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listWidgets(req: Request, res: Response) {
  try {
    const result = await service.getWidgetList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getWidget(req: Request, res: Response) {
  try {
    const result = await service.getWidgetDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createWidget(req: Request, res: Response) {
  try {
    const result = await service.createWidgetRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateWidget(req: Request, res: Response) {
  try {
    const result = await service.updateWidgetRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteWidget(req: Request, res: Response) {
  try {
    await service.deleteWidgetRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listMetricDefinitions(req: Request, res: Response) {
  try {
    const result = await service.getMetricDefinitionList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getMetricDefinition(req: Request, res: Response) {
  try {
    const result = await service.getMetricDefinitionDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createMetricDefinition(req: Request, res: Response) {
  try {
    const result = await service.createMetricDefinitionRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateMetricDefinition(req: Request, res: Response) {
  try {
    const result = await service.updateMetricDefinitionRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteMetricDefinition(req: Request, res: Response) {
  try {
    await service.deleteMetricDefinitionRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listQueryTemplates(req: Request, res: Response) {
  try {
    const result = await service.getQueryTemplateList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getQueryTemplate(req: Request, res: Response) {
  try {
    const result = await service.getQueryTemplateDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createQueryTemplate(req: Request, res: Response) {
  try {
    const result = await service.createQueryTemplateRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateQueryTemplate(req: Request, res: Response) {
  try {
    const result = await service.updateQueryTemplateRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteQueryTemplate(req: Request, res: Response) {
  try {
    await service.deleteQueryTemplateRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listSavedReports(req: Request, res: Response) {
  try {
    const result = await service.getSavedReportList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getSavedReport(req: Request, res: Response) {
  try {
    const result = await service.getSavedReportDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createSavedReport(req: Request, res: Response) {
  try {
    const result = await service.createSavedReportRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateSavedReport(req: Request, res: Response) {
  try {
    const result = await service.updateSavedReportRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteSavedReport(req: Request, res: Response) {
  try {
    await service.deleteSavedReportRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listExportJobs(req: Request, res: Response) {
  try {
    const result = await service.getExportJobList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getExportJob(req: Request, res: Response) {
  try {
    const result = await service.getExportJobDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createExportJob(req: Request, res: Response) {
  try {
    const result = await service.createExportJobRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateExportJob(req: Request, res: Response) {
  try {
    const result = await service.updateExportJobRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteExportJob(req: Request, res: Response) {
  try {
    await service.deleteExportJobRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listCohortAnalysiss(req: Request, res: Response) {
  try {
    const result = await service.getCohortAnalysisList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getCohortAnalysis(req: Request, res: Response) {
  try {
    const result = await service.getCohortAnalysisDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createCohortAnalysis(req: Request, res: Response) {
  try {
    const result = await service.createCohortAnalysisRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateCohortAnalysis(req: Request, res: Response) {
  try {
    const result = await service.updateCohortAnalysisRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteCohortAnalysis(req: Request, res: Response) {
  try {
    await service.deleteCohortAnalysisRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listRevenueModels(req: Request, res: Response) {
  try {
    const result = await service.getRevenueModelList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getRevenueModel(req: Request, res: Response) {
  try {
    const result = await service.getRevenueModelDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createRevenueModel(req: Request, res: Response) {
  try {
    const result = await service.createRevenueModelRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateRevenueModel(req: Request, res: Response) {
  try {
    const result = await service.updateRevenueModelRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteRevenueModel(req: Request, res: Response) {
  try {
    await service.deleteRevenueModelRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listDataFeeds(req: Request, res: Response) {
  try {
    const result = await service.getDataFeedList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getDataFeed(req: Request, res: Response) {
  try {
    const result = await service.getDataFeedDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createDataFeed(req: Request, res: Response) {
  try {
    const result = await service.createDataFeedRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateDataFeed(req: Request, res: Response) {
  try {
    const result = await service.updateDataFeedRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteDataFeed(req: Request, res: Response) {
  try {
    await service.deleteDataFeedRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listAlertThresholds(req: Request, res: Response) {
  try {
    const result = await service.getAlertThresholdList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getAlertThreshold(req: Request, res: Response) {
  try {
    const result = await service.getAlertThresholdDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createAlertThreshold(req: Request, res: Response) {
  try {
    const result = await service.createAlertThresholdRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateAlertThreshold(req: Request, res: Response) {
  try {
    const result = await service.updateAlertThresholdRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteAlertThreshold(req: Request, res: Response) {
  try {
    await service.deleteAlertThresholdRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

