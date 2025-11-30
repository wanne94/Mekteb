/**
 * Odsustva (Absence) API Route
 *
 * GET /api/odsustva - Get all absences (with filters)
 * POST /api/odsustva - Create new absence announcement
 */

import { NextRequest, NextResponse } from 'next/server';
import { getOdsustva, createOdsustvo } from '../../../lib/db/odsustva';
import { logger } from '../../../lib/utils/logger';

/**
 * GET /api/odsustva
 * Query params:
 * - organizationId: string (required)
 * - studentId?: string
 * - parentId?: string
 * - datum?: string (ISO date)
 * - datumOd?: string (ISO date)
 * - datumDo?: string (ISO date)
 * - status?: string (NAJAVLJENO | EVIDENTIRANO)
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

    const status = searchParams.get('status');
    const filter = {
      organizationId,
      studentId: searchParams.get('studentId') || undefined,
      parentId: searchParams.get('parentId') || undefined,
      datum: searchParams.get('datum')
        ? new Date(searchParams.get('datum')!)
        : undefined,
      datumOd: searchParams.get('datumOd')
        ? new Date(searchParams.get('datumOd')!)
        : undefined,
      datumDo: searchParams.get('datumDo')
        ? new Date(searchParams.get('datumDo')!)
        : undefined,
      status:
        status && ['NAJAVLJENO', 'EVIDENTIRANO'].includes(status)
          ? (status as 'NAJAVLJENO' | 'EVIDENTIRANO')
          : undefined,
    };

    const odsustva = await getOdsustva(filter);

    logger.info(`Fetched ${odsustva.length} odsustva for org: ${organizationId}`);

    return NextResponse.json(odsustva);
  } catch (error) {
    logger.error('Error fetching odsustva:', error);
    return NextResponse.json(
      { error: 'Failed to fetch odsustva' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/odsustva
 * Body: CreateOdsustvoInput
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validacija required polja
    if (!body.organizationId || !body.studentId || !body.parentId) {
      return NextResponse.json(
        { error: 'Missing required fields: organizationId, studentId, parentId' },
        { status: 400 }
      );
    }

    if (!body.datum) {
      return NextResponse.json(
        { error: 'Missing required field: datum' },
        { status: 400 }
      );
    }

    const odsustvo = await createOdsustvo({
      organizationId: body.organizationId,
      studentId: body.studentId,
      parentId: body.parentId,
      datum: new Date(body.datum),
      razlog: body.razlog,
    });

    logger.info(`Created new odsustvo: ${odsustvo.id}`);

    return NextResponse.json(odsustvo, { status: 201 });
  } catch (error: unknown) {
    logger.error('Error creating odsustvo:', error);

    // Handle duplicate entry error
    if (error && typeof error === 'object' && 'message' in error) {
      const errorMessage = (error as { message: string }).message;
      if (errorMessage.includes('već najavljeno')) {
        return NextResponse.json(
          { error: errorMessage },
          { status: 409 }
        );
      }
    }

    return NextResponse.json(
      { error: 'Failed to create odsustvo' },
      { status: 500 }
    );
  }
}
