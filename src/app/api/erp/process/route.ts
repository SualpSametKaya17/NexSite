// ERP Process API Route
// This endpoint can be triggered by a cron job to process outbox events
import { NextResponse } from 'next/server';
import { erpAdapter } from '@/services/erp.adapter';

export async function POST(request: Request) {
  try {
    // Optional: Add authentication check here
    const authHeader = request.headers.get('authorization');
    if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    await erpAdapter.processOutboxEvents();

    return NextResponse.json({ success: true, message: 'Outbox events processed' });
  } catch (error) {
    console.error('Failed to process outbox events:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
