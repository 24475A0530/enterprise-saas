// ==============================================================================
// ENTERPRISE DOMAIN EVENT DEFINITIONS & DISPATCHER: HELPDESK
// ==============================================================================

import { logger } from '@enterprise/logger-telemetry';

export interface HelpdeskBaseEvent {
  eventId: string;
  eventType: string;
  aggregateId: string;
  tenantId: string;
  occurredAt: Date;
  actorId?: string;
  payload: Record<string, any>;
}

export class HelpdeskEventDispatcher {
  private static subscribers: Map<string, Array<(event: HelpdeskBaseEvent) => Promise<void>>> = new Map();

  public static subscribe(eventType: string, handler: (event: HelpdeskBaseEvent) => Promise<void>): void {
    if (!this.subscribers.has(eventType)) {
      this.subscribers.set(eventType, []);
    }
    this.subscribers.get(eventType)!.push(handler);
  }

  public static async publish(event: HelpdeskBaseEvent): Promise<void> {
    logger.info('[HelpdeskEventDispatcher] Emitting domain event: ' + event.eventType, {
      eventId: event.eventId,
      tenantId: event.tenantId,
      aggregateId: event.aggregateId
    });

    const handlers = this.subscribers.get(event.eventType) || [];
    const wildcardHandlers = this.subscribers.get('*') || [];
    const allHandlers = [...handlers, ...wildcardHandlers];

    for (const handler of allHandlers) {
      try {
        await handler(event);
      } catch (err: any) {
        logger.error('[HelpdeskEventDispatcher] Subscriber handler failed for event ' + event.eventId, { error: err.message });
      }
    }
  }

  public static createEvent(eventType: string, aggregateId: string, tenantId: string, payload: Record<string, any>, actorId?: string): HelpdeskBaseEvent {
    return {
      eventId: 'evt_' + Date.now() + '_' + Math.random().toString(36).substring(7),
      eventType,
      aggregateId,
      tenantId,
      occurredAt: new Date(),
      actorId,
      payload
    };
  }
}
