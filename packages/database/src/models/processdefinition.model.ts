// ==============================================================================
// ENTERPRISE DOMAIN AGGREGATE ROOT: PROCESSDEFINITION
// ==============================================================================

import { ProcessDefinitionValidator } from '../validators/processdefinition.validator';

export class ProcessDefinitionAggregate {
  private _id: string;
  private _tenantId: string;
  private _name: string;
  private _status: string;
  private _version: number;
  private _createdAt: Date;
  private _updatedAt: Date;
  private _attributes: Record<string, any>;

  constructor(params: { id?: string; tenantId: string; name?: string; status?: string; version?: number; attributes?: Record<string, any> }) {
    const validation = ProcessDefinitionValidator.validate(params);
    if (!validation.isValid) {
      throw new Error('[ProcessDefinitionAggregate Error] ' + JSON.stringify(validation.errors));
    }
    this._id = params.id || 'agg_' + Math.random().toString(36).substring(7);
    this._tenantId = params.tenantId;
    this._name = params.name || '';
    this._status = params.status || 'ACTIVE';
    this._version = params.version || 1;
    this._createdAt = new Date();
    this._updatedAt = new Date();
    this._attributes = params.attributes || {};
  }

  get id(): string { return this._id; }
  get tenantId(): string { return this._tenantId; }
  get name(): string { return this._name; }
  get status(): string { return this._status; }
  get version(): number { return this._version; }
  get createdAt(): Date { return this._createdAt; }
  get updatedAt(): Date { return this._updatedAt; }
  get attributes(): Record<string, any> { return this._attributes; }

  public rename(newName: string): void {
    if (!newName || newName.trim().length === 0) throw new Error('New name cannot be empty');
    this._name = newName.trim();
    this._version++;
    this._updatedAt = new Date();
  }

  public transitionStatus(newStatus: string): void {
    this._status = newStatus;
    this._version++;
    this._updatedAt = new Date();
  }

  public setAttribute(key: string, value: any): void {
    this._attributes[key] = value;
    this._version++;
    this._updatedAt = new Date();
  }

  public toJSON(): Record<string, any> {
    return {
      id: this._id,
      tenantId: this._tenantId,
      name: this._name,
      status: this._status,
      version: this._version,
      createdAt: this._createdAt,
      updatedAt: this._updatedAt,
      attributes: this._attributes
    };
  }
}
