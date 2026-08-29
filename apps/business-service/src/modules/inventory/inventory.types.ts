// ==============================================================================
// DOMAIN TYPES & DATA TRANSFER OBJECTS: INVENTORY
// ==============================================================================

export interface InventoryFilterOptions {
  search?: string;
  tenantId?: string;
  startDate?: Date;
  endDate?: Date;
  status?: string;
  limit?: number;
  offset?: number;
  sortBy?: string;
  sortOrder?: 'asc' | 'desc';
}

export interface InventoryPaginationResult<T> {
  data: T[];
  total: number;
  page: number;
  pageSize: number;
  totalPages: number;
}

export interface ProductEntity {
  id: string;
  tenantId: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface CreateProductDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateProductDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface WarehouseEntity {
  id: string;
  tenantId: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface CreateWarehouseDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateWarehouseDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface StockLevelEntity {
  id: string;
  tenantId: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface CreateStockLevelDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateStockLevelDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface StockTransferEntity {
  id: string;
  tenantId: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface CreateStockTransferDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateStockTransferDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface PurchaseOrderEntity {
  id: string;
  tenantId: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface CreatePurchaseOrderDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdatePurchaseOrderDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface SupplierEntity {
  id: string;
  tenantId: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface CreateSupplierDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateSupplierDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface InventoryAuditEntity {
  id: string;
  tenantId: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface CreateInventoryAuditDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateInventoryAuditDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface BarcodeItemEntity {
  id: string;
  tenantId: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface CreateBarcodeItemDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateBarcodeItemDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface ReorderRuleEntity {
  id: string;
  tenantId: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface CreateReorderRuleDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateReorderRuleDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface ShippingCarrierEntity {
  id: string;
  tenantId: string;
  createdAt: Date;
  updatedAt: Date;
  deletedAt?: Date | null;
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface CreateShippingCarrierDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

export interface UpdateShippingCarrierDto {
  name?: string;
  title?: string;
  status?: string;
  metadata?: Record<string, any>;
  [key: string]: any;
}

