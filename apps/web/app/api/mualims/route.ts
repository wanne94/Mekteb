/**
 * Mualims API Route
 */

import { NextRequest, NextResponse } from 'next/server';
import { getMualims, createMualim } from '../../../lib/db/mualims';
import { logger } from '../../../lib/utils/logger';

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

    const mualims = await getMualims(organizationId);
    return NextResponse.json(mualims);
  } catch (error) {
    logger.error('Error fetching mualims:', error);
    return NextResponse.json(
      { error: 'Failed to fetch mualims' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.organizationId || !body.userId || !body.membershipId) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const mualim = await createMualim(body);
    logger.info(`Created new mualim: ${mualim.id}`);

    return NextResponse.json(mualim, { status: 201 });
  } catch (error) {
    logger.error('Error creating mualim:', error);
    return NextResponse.json(
      { error: 'Failed to create mualim' },
      { status: 500 }
    );
  }
}
