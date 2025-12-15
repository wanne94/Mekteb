/**
 * API Route: /api/health
 *
 * Health check endpoint za verifikaciju da li API radi
 */

import { NextResponse } from 'next/server';
import { checkDatabaseConnection } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function GET() {
  const dbConnected = await checkDatabaseConnection();

  if (!dbConnected) {
    return NextResponse.json(
      {
        status: 'unhealthy',
        database: 'disconnected',
        timestamp: new Date().toISOString(),
      },
      { status: 503 }
    );
  }

  return NextResponse.json({
    status: 'healthy',
    database: 'connected',
    timestamp: new Date().toISOString(),
  });
}
