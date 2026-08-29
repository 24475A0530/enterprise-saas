import { Request, Response } from 'express';
import { InventoryService } from './inventory.service';

const service = new InventoryService();

export async function handleReceiveShipment(req: Request, res: Response) {
  try {
    const result = await service.receiveShipment(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleTransferStock(req: Request, res: Response) {
  try {
    const result = await service.transferStock(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleAdjustQuantity(req: Request, res: Response) {
  try {
    const result = await service.adjustQuantity(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleCheckReorderPoint(req: Request, res: Response) {
  try {
    const result = await service.checkReorderPoint(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleCalculateValuation(req: Request, res: Response) {
  try {
    const result = await service.calculateValuation(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleReconcileAudit(req: Request, res: Response) {
  try {
    const result = await service.reconcileAudit(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleGeneratePurchaseOrder(req: Request, res: Response) {
  try {
    const result = await service.generatePurchaseOrder(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleScanBarcode(req: Request, res: Response) {
  try {
    const result = await service.scanBarcode(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleCalculateLeadTimes(req: Request, res: Response) {
  try {
    const result = await service.calculateLeadTimes(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function handleReserveStockForOrder(req: Request, res: Response) {
  try {
    const result = await service.reserveStockForOrder(req.body);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listProducts(req: Request, res: Response) {
  try {
    const result = await service.getProductList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getProduct(req: Request, res: Response) {
  try {
    const result = await service.getProductDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createProduct(req: Request, res: Response) {
  try {
    const result = await service.createProductRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateProduct(req: Request, res: Response) {
  try {
    const result = await service.updateProductRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteProduct(req: Request, res: Response) {
  try {
    await service.deleteProductRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listWarehouses(req: Request, res: Response) {
  try {
    const result = await service.getWarehouseList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getWarehouse(req: Request, res: Response) {
  try {
    const result = await service.getWarehouseDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createWarehouse(req: Request, res: Response) {
  try {
    const result = await service.createWarehouseRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateWarehouse(req: Request, res: Response) {
  try {
    const result = await service.updateWarehouseRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteWarehouse(req: Request, res: Response) {
  try {
    await service.deleteWarehouseRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listStockLevels(req: Request, res: Response) {
  try {
    const result = await service.getStockLevelList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getStockLevel(req: Request, res: Response) {
  try {
    const result = await service.getStockLevelDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createStockLevel(req: Request, res: Response) {
  try {
    const result = await service.createStockLevelRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateStockLevel(req: Request, res: Response) {
  try {
    const result = await service.updateStockLevelRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteStockLevel(req: Request, res: Response) {
  try {
    await service.deleteStockLevelRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listStockTransfers(req: Request, res: Response) {
  try {
    const result = await service.getStockTransferList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getStockTransfer(req: Request, res: Response) {
  try {
    const result = await service.getStockTransferDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createStockTransfer(req: Request, res: Response) {
  try {
    const result = await service.createStockTransferRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateStockTransfer(req: Request, res: Response) {
  try {
    const result = await service.updateStockTransferRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteStockTransfer(req: Request, res: Response) {
  try {
    await service.deleteStockTransferRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listPurchaseOrders(req: Request, res: Response) {
  try {
    const result = await service.getPurchaseOrderList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getPurchaseOrder(req: Request, res: Response) {
  try {
    const result = await service.getPurchaseOrderDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createPurchaseOrder(req: Request, res: Response) {
  try {
    const result = await service.createPurchaseOrderRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updatePurchaseOrder(req: Request, res: Response) {
  try {
    const result = await service.updatePurchaseOrderRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deletePurchaseOrder(req: Request, res: Response) {
  try {
    await service.deletePurchaseOrderRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listSuppliers(req: Request, res: Response) {
  try {
    const result = await service.getSupplierList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getSupplier(req: Request, res: Response) {
  try {
    const result = await service.getSupplierDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createSupplier(req: Request, res: Response) {
  try {
    const result = await service.createSupplierRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateSupplier(req: Request, res: Response) {
  try {
    const result = await service.updateSupplierRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteSupplier(req: Request, res: Response) {
  try {
    await service.deleteSupplierRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listInventoryAudits(req: Request, res: Response) {
  try {
    const result = await service.getInventoryAuditList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getInventoryAudit(req: Request, res: Response) {
  try {
    const result = await service.getInventoryAuditDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createInventoryAudit(req: Request, res: Response) {
  try {
    const result = await service.createInventoryAuditRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateInventoryAudit(req: Request, res: Response) {
  try {
    const result = await service.updateInventoryAuditRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteInventoryAudit(req: Request, res: Response) {
  try {
    await service.deleteInventoryAuditRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listBarcodeItems(req: Request, res: Response) {
  try {
    const result = await service.getBarcodeItemList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getBarcodeItem(req: Request, res: Response) {
  try {
    const result = await service.getBarcodeItemDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createBarcodeItem(req: Request, res: Response) {
  try {
    const result = await service.createBarcodeItemRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateBarcodeItem(req: Request, res: Response) {
  try {
    const result = await service.updateBarcodeItemRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteBarcodeItem(req: Request, res: Response) {
  try {
    await service.deleteBarcodeItemRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listReorderRules(req: Request, res: Response) {
  try {
    const result = await service.getReorderRuleList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getReorderRule(req: Request, res: Response) {
  try {
    const result = await service.getReorderRuleDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createReorderRule(req: Request, res: Response) {
  try {
    const result = await service.createReorderRuleRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateReorderRule(req: Request, res: Response) {
  try {
    const result = await service.updateReorderRuleRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteReorderRule(req: Request, res: Response) {
  try {
    await service.deleteReorderRuleRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function listShippingCarriers(req: Request, res: Response) {
  try {
    const result = await service.getShippingCarrierList(req.query as any);
    res.json(result);
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

export async function getShippingCarrier(req: Request, res: Response) {
  try {
    const result = await service.getShippingCarrierDetails(req.params.id);
    res.json(result);
  } catch (err: any) {
    res.status(404).json({ error: err.message });
  }
}

export async function createShippingCarrier(req: Request, res: Response) {
  try {
    const result = await service.createShippingCarrierRecord(req.body);
    res.status(201).json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function updateShippingCarrier(req: Request, res: Response) {
  try {
    const result = await service.updateShippingCarrierRecord(req.params.id, req.body);
    res.json(result);
  } catch (err: any) {
    res.status(400).json({ error: err.message });
  }
}

export async function deleteShippingCarrier(req: Request, res: Response) {
  try {
    await service.deleteShippingCarrierRecord(req.params.id);
    res.status(204).send();
  } catch (err: any) {
    res.status(500).json({ error: err.message });
  }
}

