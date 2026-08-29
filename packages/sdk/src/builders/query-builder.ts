// Type-Safe Fluent API Query Builder for Enterprise SDK
export type FilterOperator = 'eq' | 'neq' | 'gt' | 'gte' | 'lt' | 'lte' | 'in' | 'nin' | 'contains' | 'startsWith';

export interface FilterExpression {
  field: string;
  operator: FilterOperator;
  value: any;
}

export interface SortExpression {
  field: string;
  direction: 'asc' | 'desc';
}

export class EnterpriseQueryBuilder<T = any> {
  private filters: FilterExpression[] = [];
  private sorts: SortExpression[] = [];
  private pageNumber: number = 1;
  private limitCount: number = 50;
  private selectedFields: (keyof T | string)[] = [];
  private includes: string[] = [];

  public where(field: keyof T | string, operator: FilterOperator, value: any): this {
    this.filters.push({ field: String(field), operator, value });
    return this;
  }

  public orderBy(field: keyof T | string, direction: 'asc' | 'desc' = 'asc'): this {
    this.sorts.push({ field: String(field), direction });
    return this;
  }

  public paginate(page: number, limit: number = 50): this {
    this.pageNumber = Math.max(1, page);
    this.limitCount = Math.max(1, Math.min(limit, 500));
    return this;
  }

  public select(fields: (keyof T | string)[]): this {
    this.selectedFields = fields;
    return this;
  }

  public include(relations: string[]): this {
    this.includes = relations;
    return this;
  }

  public toQueryParams(): Record<string, string> {
    const params: Record<string, string> = {
      page: String(this.pageNumber),
      limit: String(this.limitCount)
    };

    if (this.filters.length > 0) {
      params['filters'] = JSON.stringify(this.filters);
    }
    if (this.sorts.length > 0) {
      params['sort'] = JSON.stringify(this.sorts);
    }
    if (this.selectedFields.length > 0) {
      params['select'] = this.selectedFields.join(',');
    }
    if (this.includes.length > 0) {
      params['include'] = this.includes.join(',');
    }

    return params;
  }
}
