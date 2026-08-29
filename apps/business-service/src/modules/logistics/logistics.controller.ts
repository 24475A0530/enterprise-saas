import { Request, Response } from 'express';
import { LogisticsService } from './logistics.service';

const service = new LogisticsService();

export async function executeOptimizeRoute(req: Request, res: Response) {
  try {
    const result = await service.optimizeRoute(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeDispatchDriver(req: Request, res: Response) {
  try {
    const result = await service.dispatchDriver(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeLogGpsCoordinates(req: Request, res: Response) {
  try {
    const result = await service.logGpsCoordinates(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeConfirmDeliveryProof(req: Request, res: Response) {
  try {
    const result = await service.confirmDeliveryProof(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeScheduleMaintenance(req: Request, res: Response) {
  try {
    const result = await service.scheduleMaintenance(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeCalculateFuelEfficiency(req: Request, res: Response) {
  try {
    const result = await service.calculateFuelEfficiency(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeEvaluateGeofenceAlert(req: Request, res: Response) {
  try {
    const result = await service.evaluateGeofenceAlert(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeAssignCarrier(req: Request, res: Response) {
  try {
    const result = await service.assignCarrier(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeTrackConsignmentLive(req: Request, res: Response) {
  try {
    const result = await service.trackConsignmentLive(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeExportFleetMetrics(req: Request, res: Response) {
  try {
    const result = await service.exportFleetMetrics(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllFleetVehicles(req: Request, res: Response) {
  try {
    const result = await service.fetchFleetVehicleList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleFleetVehicle(req: Request, res: Response) {
  try {
    const result = await service.fetchFleetVehicleById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postFleetVehicle(req: Request, res: Response) {
  try {
    const result = await service.saveFleetVehicle(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putFleetVehicle(req: Request, res: Response) {
  try {
    const result = await service.modifyFleetVehicle(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyFleetVehicle(req: Request, res: Response) {
  try {
    await service.purgeFleetVehicle(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllDrivers(req: Request, res: Response) {
  try {
    const result = await service.fetchDriverList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleDriver(req: Request, res: Response) {
  try {
    const result = await service.fetchDriverById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postDriver(req: Request, res: Response) {
  try {
    const result = await service.saveDriver(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putDriver(req: Request, res: Response) {
  try {
    const result = await service.modifyDriver(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyDriver(req: Request, res: Response) {
  try {
    await service.purgeDriver(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllDeliveryRoutes(req: Request, res: Response) {
  try {
    const result = await service.fetchDeliveryRouteList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleDeliveryRoute(req: Request, res: Response) {
  try {
    const result = await service.fetchDeliveryRouteById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postDeliveryRoute(req: Request, res: Response) {
  try {
    const result = await service.saveDeliveryRoute(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putDeliveryRoute(req: Request, res: Response) {
  try {
    const result = await service.modifyDeliveryRoute(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyDeliveryRoute(req: Request, res: Response) {
  try {
    await service.purgeDeliveryRoute(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllDispatchJobs(req: Request, res: Response) {
  try {
    const result = await service.fetchDispatchJobList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleDispatchJob(req: Request, res: Response) {
  try {
    const result = await service.fetchDispatchJobById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postDispatchJob(req: Request, res: Response) {
  try {
    const result = await service.saveDispatchJob(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putDispatchJob(req: Request, res: Response) {
  try {
    const result = await service.modifyDispatchJob(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyDispatchJob(req: Request, res: Response) {
  try {
    await service.purgeDispatchJob(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllWaypoints(req: Request, res: Response) {
  try {
    const result = await service.fetchWaypointList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleWaypoint(req: Request, res: Response) {
  try {
    const result = await service.fetchWaypointById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postWaypoint(req: Request, res: Response) {
  try {
    const result = await service.saveWaypoint(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putWaypoint(req: Request, res: Response) {
  try {
    const result = await service.modifyWaypoint(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyWaypoint(req: Request, res: Response) {
  try {
    await service.purgeWaypoint(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllFuelLogs(req: Request, res: Response) {
  try {
    const result = await service.fetchFuelLogList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleFuelLog(req: Request, res: Response) {
  try {
    const result = await service.fetchFuelLogById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postFuelLog(req: Request, res: Response) {
  try {
    const result = await service.saveFuelLog(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putFuelLog(req: Request, res: Response) {
  try {
    const result = await service.modifyFuelLog(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyFuelLog(req: Request, res: Response) {
  try {
    await service.purgeFuelLog(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllMaintenanceRecords(req: Request, res: Response) {
  try {
    const result = await service.fetchMaintenanceRecordList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleMaintenanceRecord(req: Request, res: Response) {
  try {
    const result = await service.fetchMaintenanceRecordById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postMaintenanceRecord(req: Request, res: Response) {
  try {
    const result = await service.saveMaintenanceRecord(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putMaintenanceRecord(req: Request, res: Response) {
  try {
    const result = await service.modifyMaintenanceRecord(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyMaintenanceRecord(req: Request, res: Response) {
  try {
    await service.purgeMaintenanceRecord(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllGeofenceAreas(req: Request, res: Response) {
  try {
    const result = await service.fetchGeofenceAreaList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleGeofenceArea(req: Request, res: Response) {
  try {
    const result = await service.fetchGeofenceAreaById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postGeofenceArea(req: Request, res: Response) {
  try {
    const result = await service.saveGeofenceArea(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putGeofenceArea(req: Request, res: Response) {
  try {
    const result = await service.modifyGeofenceArea(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyGeofenceArea(req: Request, res: Response) {
  try {
    await service.purgeGeofenceArea(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllDeliveryProofs(req: Request, res: Response) {
  try {
    const result = await service.fetchDeliveryProofList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleDeliveryProof(req: Request, res: Response) {
  try {
    const result = await service.fetchDeliveryProofById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postDeliveryProof(req: Request, res: Response) {
  try {
    const result = await service.saveDeliveryProof(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putDeliveryProof(req: Request, res: Response) {
  try {
    const result = await service.modifyDeliveryProof(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyDeliveryProof(req: Request, res: Response) {
  try {
    await service.purgeDeliveryProof(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllCarrierRates(req: Request, res: Response) {
  try {
    const result = await service.fetchCarrierRateList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleCarrierRate(req: Request, res: Response) {
  try {
    const result = await service.fetchCarrierRateById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postCarrierRate(req: Request, res: Response) {
  try {
    const result = await service.saveCarrierRate(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putCarrierRate(req: Request, res: Response) {
  try {
    const result = await service.modifyCarrierRate(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyCarrierRate(req: Request, res: Response) {
  try {
    await service.purgeCarrierRate(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

