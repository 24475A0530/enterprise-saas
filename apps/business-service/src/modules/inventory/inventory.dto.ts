export interface CreateInventoryDto {
  name: string;
  description?: string;
  metadata?: Record<string, any>;
}

export interface UpdateInventoryDto {
  name?: string;
  description?: string;
  metadata?: Record<string, any>;
}
