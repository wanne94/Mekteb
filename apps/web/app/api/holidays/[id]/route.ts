/**
 * Holiday (Praznik) API Route - Single Resource
 *
 * GET /api/holidays/[id] - Get single holiday
 * PUT /api/holidays/[id] - Update holiday
 * DELETE /api/holidays/[id] - Delete holiday
 */

import { NextRequest, NextResponse } from 'next/server';
import { getHolidayById, updateHoliday, deleteHoliday } from '../../../../lib/db/holidays';
import { logger } from '../../../../lib/utils/logger';

export const dynamic = 'force-dynamic';

interface RouteParams {
  params: Promise<{ id: string }>;
}

/**
 * GET /api/holidays/[id]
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

    const holiday = await getHolidayById(id, organizationId);

    if (!holiday) {
      return NextResponse.json(
        { error: 'Holiday not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(holiday);
  } catch (error) {
    logger.error('Error fetching holiday:', error);
    return NextResponse.json(
      { error: 'Failed to fetch holiday' },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/holidays/[id]
 * Body: UpdateHolidayInput + organizationId
 */
export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    const { id } = await params;
    const body = await request.json();

    if (!body.organizationId) {
      return NextResponse.json(
        { error: 'organizationId is required' },
        { status: 400 }
      );
    }

    // Pripremi podatke za ažuriranje
    const updateData: {
      name?: string;
      startDate?: Date;
      endDate?: Date;
      description?: string;
    } = {};

    if (body.name) updateData.name = body.name;
    if (body.startDate) updateData.startDate = new Date(body.startDate);
    if (body.endDate) updateData.endDate = new Date(body.endDate);
    if (body.description !== undefined) updateData.description = body.description;

    // Validacija datuma ako su oba prisutna
    if (updateData.startDate && updateData.endDate) {
      if (updateData.endDate < updateData.startDate) {
        return NextResponse.json(
          { error: 'End date cannot be before start date' },
          { status: 400 }
        );
      }
    }

    const holiday = await updateHoliday(id, body.organizationId, updateData);

    logger.info(`Updated holiday: ${holiday.id}`);

    return NextResponse.json(holiday);
  } catch (error: unknown) {
    logger.error('Error updating holiday:', error);

    if (error && typeof error === 'object' && 'message' in error) {
      const errorMessage = (error as { message: string }).message;
      if (errorMessage.includes('not found') || errorMessage.includes('nije pronađen')) {
        return NextResponse.json(
          { error: errorMessage },
          { status: 404 }
        );
      }
      if (errorMessage.includes('preklapa')) {
        return NextResponse.json(
          { error: errorMessage },
          { status: 409 }
        );
      }
    }

    return NextResponse.json(
      { error: 'Failed to update holiday' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/holidays/[id]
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

    await deleteHoliday(id, organizationId);

    logger.info(`Deleted holiday: ${id}`);

    return NextResponse.json({ success: true });
  } catch (error: unknown) {
    logger.error('Error deleting holiday:', error);

    if (error && typeof error === 'object' && 'message' in error) {
      const errorMessage = (error as { message: string }).message;
      if (errorMessage.includes('not found') || errorMessage.includes('nije pronađen')) {
        return NextResponse.json(
          { error: errorMessage },
          { status: 404 }
        );
      }
    }

    return NextResponse.json(
      { error: 'Failed to delete holiday' },
      { status: 500 }
    );
  }
}
