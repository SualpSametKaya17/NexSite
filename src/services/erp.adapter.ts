// ERP Adapter - Integration Layer
import { prisma } from '@/lib/db';

export type ERPEventType =
  | 'DUES_CREATED'
  | 'DUES_PAID'
  | 'REQUEST_CREATED'
  | 'REQUEST_COMPLETED'
  | 'RESERVATION_CREATED'
  | 'RESERVATION_CANCELLED';

interface ERPEvent {
  eventType: ERPEventType;
  payload: Record<string, any>;
}

export class ERPAdapter {
  private apiUrl: string;
  private apiKey: string;

  constructor() {
    this.apiUrl = process.env.ERP_API_URL || '';
    this.apiKey = process.env.ERP_API_KEY || '';
  }

  /**
   * Create an outbox event for ERP synchronization
   * Uses Event Outbox Pattern for reliable message delivery
   */
  async createOutboxEvent(event: ERPEvent): Promise<void> {
    await prisma.outboxEvent.create({
      data: {
        eventType: event.eventType,
        payload: JSON.stringify(event.payload),
        status: 'PENDING',
      },
    });
  }

  /**
   * Process pending outbox events
   * This should be called by a background worker/cron job
   */
  async processOutboxEvents(): Promise<void> {
    const pendingEvents = await prisma.outboxEvent.findMany({
      where: {
        status: 'PENDING',
        retryCount: { lt: 3 }, // Max 3 retries
      },
      take: 10, // Process 10 at a time
      orderBy: { createdAt: 'asc' },
    });

    for (const event of pendingEvents) {
      try {
        await this.sendToERP(event.eventType, JSON.parse(event.payload));

        // Mark as sent
        await prisma.outboxEvent.update({
          where: { id: event.id },
          data: {
            status: 'SENT',
            processedAt: new Date(),
          },
        });
      } catch (error) {
        // Increment retry count
        await prisma.outboxEvent.update({
          where: { id: event.id },
          data: {
            status: 'FAILED',
            retryCount: event.retryCount + 1,
          },
        });

        console.error(`Failed to send event ${event.id}:`, error);
      }
    }
  }

  /**
   * Send event to ERP system via HTTP
   */
  private async sendToERP(eventType: string, payload: any): Promise<void> {
    if (!this.apiUrl) {
      console.warn('ERP_API_URL not configured, skipping ERP sync');
      return;
    }

    const response = await fetch(`${this.apiUrl}/events`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${this.apiKey}`,
      },
      body: JSON.stringify({
        eventType,
        payload,
        timestamp: new Date().toISOString(),
      }),
    });

    if (!response.ok) {
      throw new Error(`ERP API returned ${response.status}`);
    }
  }

  // Helper methods for common events

  async syncDuesCreated(duesId: string): Promise<void> {
    const dues = await prisma.dues.findUnique({
      where: { id: duesId },
      include: { site: true, unit: true },
    });

    if (!dues) return;

    await this.createOutboxEvent({
      eventType: 'DUES_CREATED',
      payload: {
        duesId: dues.id,
        siteId: dues.siteId,
        siteName: dues.site.name,
        unitId: dues.unitId,
        amount: dues.amount,
        year: dues.year,
        month: dues.month,
        dueDate: dues.dueDate.toISOString(),
      },
    });
  }

  async syncRequestCompleted(requestId: string): Promise<void> {
    const request = await prisma.request.findUnique({
      where: { id: requestId },
      include: { site: true, createdBy: true },
    });

    if (!request) return;

    await this.createOutboxEvent({
      eventType: 'REQUEST_COMPLETED',
      payload: {
        requestId: request.id,
        siteId: request.siteId,
        category: request.category,
        price: request.price,
        completedAt: new Date().toISOString(),
      },
    });
  }
}

// Export singleton instance
export const erpAdapter = new ERPAdapter();
