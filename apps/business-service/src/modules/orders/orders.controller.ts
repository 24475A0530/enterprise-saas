import { Request, Response } from 'express';
import { OrdersService } from './orders.service';

const service = new OrdersService();

export async function executeCreateOrder(req: Request, res: Response) {
  try {
    const result = await service.createOrder(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeAuthorizePayment(req: Request, res: Response) {
  try {
    const result = await service.authorizePayment(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeAllocateInventory(req: Request, res: Response) {
  try {
    const result = await service.allocateInventory(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeFulfillOrder(req: Request, res: Response) {
  try {
    const result = await service.fulfillOrder(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeGeneratePackingSlip(req: Request, res: Response) {
  try {
    const result = await service.generatePackingSlip(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeProcessReturn(req: Request, res: Response) {
  try {
    const result = await service.processReturn(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeCalculateOrderDiscounts(req: Request, res: Response) {
  try {
    const result = await service.calculateOrderDiscounts(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeCapturePayment(req: Request, res: Response) {
  try {
    const result = await service.capturePayment(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeCancelSalesOrder(req: Request, res: Response) {
  try {
    const result = await service.cancelSalesOrder(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function executeExportOrdersCsv(req: Request, res: Response) {
  try {
    const result = await service.exportOrdersCsv(req.body);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllSalesOrders(req: Request, res: Response) {
  try {
    const result = await service.fetchSalesOrderList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleSalesOrder(req: Request, res: Response) {
  try {
    const result = await service.fetchSalesOrderById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postSalesOrder(req: Request, res: Response) {
  try {
    const result = await service.saveSalesOrder(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putSalesOrder(req: Request, res: Response) {
  try {
    const result = await service.modifySalesOrder(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroySalesOrder(req: Request, res: Response) {
  try {
    await service.purgeSalesOrder(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllOrderItems(req: Request, res: Response) {
  try {
    const result = await service.fetchOrderItemList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleOrderItem(req: Request, res: Response) {
  try {
    const result = await service.fetchOrderItemById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postOrderItem(req: Request, res: Response) {
  try {
    const result = await service.saveOrderItem(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putOrderItem(req: Request, res: Response) {
  try {
    const result = await service.modifyOrderItem(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyOrderItem(req: Request, res: Response) {
  try {
    await service.purgeOrderItem(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllFulfillments(req: Request, res: Response) {
  try {
    const result = await service.fetchFulfillmentList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleFulfillment(req: Request, res: Response) {
  try {
    const result = await service.fetchFulfillmentById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postFulfillment(req: Request, res: Response) {
  try {
    const result = await service.saveFulfillment(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putFulfillment(req: Request, res: Response) {
  try {
    const result = await service.modifyFulfillment(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyFulfillment(req: Request, res: Response) {
  try {
    await service.purgeFulfillment(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllShipmentTracks(req: Request, res: Response) {
  try {
    const result = await service.fetchShipmentTrackList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleShipmentTrack(req: Request, res: Response) {
  try {
    const result = await service.fetchShipmentTrackById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postShipmentTrack(req: Request, res: Response) {
  try {
    const result = await service.saveShipmentTrack(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putShipmentTrack(req: Request, res: Response) {
  try {
    const result = await service.modifyShipmentTrack(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyShipmentTrack(req: Request, res: Response) {
  try {
    await service.purgeShipmentTrack(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllReturnAuthorizations(req: Request, res: Response) {
  try {
    const result = await service.fetchReturnAuthorizationList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleReturnAuthorization(req: Request, res: Response) {
  try {
    const result = await service.fetchReturnAuthorizationById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postReturnAuthorization(req: Request, res: Response) {
  try {
    const result = await service.saveReturnAuthorization(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putReturnAuthorization(req: Request, res: Response) {
  try {
    const result = await service.modifyReturnAuthorization(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyReturnAuthorization(req: Request, res: Response) {
  try {
    await service.purgeReturnAuthorization(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllDiscountRules(req: Request, res: Response) {
  try {
    const result = await service.fetchDiscountRuleList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleDiscountRule(req: Request, res: Response) {
  try {
    const result = await service.fetchDiscountRuleById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postDiscountRule(req: Request, res: Response) {
  try {
    const result = await service.saveDiscountRule(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putDiscountRule(req: Request, res: Response) {
  try {
    const result = await service.modifyDiscountRule(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyDiscountRule(req: Request, res: Response) {
  try {
    await service.purgeDiscountRule(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllPriceBooks(req: Request, res: Response) {
  try {
    const result = await service.fetchPriceBookList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSinglePriceBook(req: Request, res: Response) {
  try {
    const result = await service.fetchPriceBookById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postPriceBook(req: Request, res: Response) {
  try {
    const result = await service.savePriceBook(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putPriceBook(req: Request, res: Response) {
  try {
    const result = await service.modifyPriceBook(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyPriceBook(req: Request, res: Response) {
  try {
    await service.purgePriceBook(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllCustomerTiers(req: Request, res: Response) {
  try {
    const result = await service.fetchCustomerTierList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleCustomerTier(req: Request, res: Response) {
  try {
    const result = await service.fetchCustomerTierById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postCustomerTier(req: Request, res: Response) {
  try {
    const result = await service.saveCustomerTier(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putCustomerTier(req: Request, res: Response) {
  try {
    const result = await service.modifyCustomerTier(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyCustomerTier(req: Request, res: Response) {
  try {
    await service.purgeCustomerTier(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllOrderInvoices(req: Request, res: Response) {
  try {
    const result = await service.fetchOrderInvoiceList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSingleOrderInvoice(req: Request, res: Response) {
  try {
    const result = await service.fetchOrderInvoiceById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postOrderInvoice(req: Request, res: Response) {
  try {
    const result = await service.saveOrderInvoice(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putOrderInvoice(req: Request, res: Response) {
  try {
    const result = await service.modifyOrderInvoice(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyOrderInvoice(req: Request, res: Response) {
  try {
    await service.purgeOrderInvoice(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getAllPaymentCaptures(req: Request, res: Response) {
  try {
    const result = await service.fetchPaymentCaptureList(req.query as any);
    res.json(result);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

export async function getSinglePaymentCapture(req: Request, res: Response) {
  try {
    const result = await service.fetchPaymentCaptureById(req.params.id);
    res.json(result);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
}

export async function postPaymentCapture(req: Request, res: Response) {
  try {
    const result = await service.savePaymentCapture(req.body);
    res.status(201).json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function putPaymentCapture(req: Request, res: Response) {
  try {
    const result = await service.modifyPaymentCapture(req.params.id, req.body);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
}

export async function destroyPaymentCapture(req: Request, res: Response) {
  try {
    await service.purgePaymentCapture(req.params.id);
    res.status(204).send();
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
}

