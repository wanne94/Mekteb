/**
 * Holidays (Praznici) API Route
 *
 * GET /api/holidays - Get all holidays (with filters)
 * POST /api/holidays - Create new holiday
 */

import { NextRequest, NextResponse } from 'next/server';
import { getHolidays, createHoliday } from '../../../lib/db/holidays';
import { logger } from '../../../lib/utils/logger';

export const dynamic = 'force-dynamic';

/**
 * GET /api/holidays
 * Query params:
 * - organizationId: string (required)
 * - upcoming?: boolean (only show future holidays)
 * - startDate?: string (ISO date)
 * - endDate?: string (ISO date)
 */
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = request.nextUrl;
    const organizationId = searchParams.get('organizationId');

    if (!organizationId) {
      return NextResponse.json(
        { error: 'organizationId is required' },
        { status: 400 }
      );
    }

    const filter = {
      organizationId,
      upcoming: searchParams.get('upcoming') === 'true',
      startDate: searchParams.get('startDate')
        ? new Date(searchParams.get('startDate')!)
        : undefined,
      endDate: searchParams.get('endDate')
        ? new Date(searchParams.get('endDate')!)
        : undefined,
    };

    const holidays = await getHolidays(filter);

    logger.info(`Fetched ${holidays.length} holidays for org: ${organizationId}`);

    return NextResponse.json(holidays);
  } catch (error) {
    logger.error('Error fetching holidays:', error);
    return NextResponse.json(
      { error: 'Failed to fetch holidays' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/holidays
 * Body: CreateHolidayInput
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validacija required polja
    if (!body.organizationId || !body.name || !body.startDate || !body.endDate || !body.createdBy) {
      return NextResponse.json(
        { error: 'Missing required fields: organizationId, name, startDate, endDate, createdBy' },
        { status: 400 }
      );
    }

    // Validacija datuma
    const startDate = new Date(body.startDate);
    const endDate = new Date(body.endDate);

    if (endDate < startDate) {
      return NextResponse.json(
        { error: 'End date cannot be before start date' },
        { status: 400 }
      );
    }

    const holiday = await createHoliday({
      organizationId: body.organizationId,
      name: body.name,
      startDate,
      endDate,
      description: body.description,
      createdBy: body.createdBy,
    });

    logger.info(`Created new holiday: ${holiday.id} - ${holiday.name}`);

    return NextResponse.json(holiday, { status: 201 });
  } catch (error: unknown) {
    logger.error('Error creating holiday:', error);

    // Handle conflict error (overlapping holidays)
    if (error && typeof error === 'object' && 'message' in error) {
      const errorMessage = (error as { message: string }).message;
      if (errorMessage.includes('preklapa')) {
        return NextResponse.json(
          { error: errorMessage },
          { status: 409 }
        );
      }
    }

    return NextResponse.json(
      { error: 'Failed to create holiday' },
      { status: 500 }
    );
  }
}
