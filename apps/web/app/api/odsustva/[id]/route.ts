/**
 * Odsustvo (Absence) by ID API Route
 *
 * GET /api/odsustva/[id] - Get absence by ID
 * DELETE /api/odsustva/[id] - Delete/cancel absence
 */

import { NextRequest, NextResponse } from 'next/server';
import { getOdsustvoById, deleteOdsustvo } from '../../../../lib/db/odsustva';
import { logger } from '../../../../lib/utils/logger';

interface RouteParams {
  params: Promise<{ id: string }>;
}

/**
 * GET /api/odsustva/[id]
 * Query params:
 * - organizationId: string (required)
 */
export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;
    const { searchParams } = request.nextUrl;
    const organizationId = searchParams.get('organizationId');

    if (!organizationId) {
      return NextResponse.json(
        { error: 'organizationId is required' },
        { status: 400 }
      );
    }

    const odsustvo = await getOdsustvoById(id, organizationId);

    if (!odsustvo) {
      return NextResponse.json(
        { error: 'Odsustvo not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(odsustvo);
  } catch (error) {
    logger.error('Error fetching odsustvo:', error);
    return NextResponse.json(
      { error: 'Failed to fetch odsustvo' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/odsustva/[id]
 * Query params:
 * - organizationId: string (required)
 */
export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;
    const { searchParams } = request.nextUrl;
    const organizationId = searchParams.get('organizationId');

    if (!organizationId) {
      return NextResponse.json(
        { error: 'organizationId is required' },
        { status: 400 }
      );
    }

    await deleteOdsustvo(id, organizationId);

    logger.info(`Deleted odsustvo: ${id}`);

    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    logger.error('Error deleting odsustvo:', error);

    if (error && typeof error === 'object' && 'message' in error) {
      const errorMessage = (error as { message: string }).message;
      if (errorMessage.includes('not found')) {
        return NextResponse.json(
          { error: 'Odsustvo not found' },
          { status: 404 }
        );
      }
    }

    return NextResponse.json(
      { error: 'Failed to delete odsustvo' },
      { status: 500 }
    );
  }
}
