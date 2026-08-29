import { OrdersService } from '../apps/business-service/src/modules/orders/orders.service';

describe('Enterprise Suite: Orders', () => {
  let s: OrdersService;

  beforeEach(() => {
    s = new OrdersService();
  });

  it('should test createOrder', async () => {
    const res = await s.createOrder({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test authorizePayment', async () => {
    const res = await s.authorizePayment({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test allocateInventory', async () => {
    const res = await s.allocateInventory({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test fulfillOrder', async () => {
    const res = await s.fulfillOrder({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test generatePackingSlip', async () => {
    const res = await s.generatePackingSlip({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test processReturn', async () => {
    const res = await s.processReturn({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test calculateOrderDiscounts', async () => {
    const res = await s.calculateOrderDiscounts({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test capturePayment', async () => {
    const res = await s.capturePayment({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test cancelSalesOrder', async () => {
    const res = await s.cancelSalesOrder({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should test exportOrdersCsv', async () => {
    const res = await s.exportOrdersCsv({ test: true });
    expect(res.ok).toBe(true);
  });

  it('should list SalesOrder', async () => {
    const res = await s.fetchSalesOrderList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list OrderItem', async () => {
    const res = await s.fetchOrderItemList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list Fulfillment', async () => {
    const res = await s.fetchFulfillmentList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list ShipmentTrack', async () => {
    const res = await s.fetchShipmentTrackList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list ReturnAuthorization', async () => {
    const res = await s.fetchReturnAuthorizationList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list DiscountRule', async () => {
    const res = await s.fetchDiscountRuleList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list PriceBook', async () => {
    const res = await s.fetchPriceBookList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list CustomerTier', async () => {
    const res = await s.fetchCustomerTierList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list OrderInvoice', async () => {
    const res = await s.fetchOrderInvoiceList();
    expect(Array.isArray(res.items)).toBe(true);
  });

  it('should list PaymentCapture', async () => {
    const res = await s.fetchPaymentCaptureList();
    expect(Array.isArray(res.items)).toBe(true);
  });

});
