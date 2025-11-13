/**
 * Razredi API Route
 */

import { NextRequest, NextResponse } from 'next/server';
import { getRazredi, createRazred } from '../../../lib/db/razredi';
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

    const razredi = await getRazredi(organizationId);
    return NextResponse.json(razredi);
  } catch (error) {
    logger.error('Error fetching razredi:', error);
    return NextResponse.json(
      { error: 'Failed to fetch razredi' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    if (!body.organizationId || !body.naziv || !body.stepen || !body.mualimId) {
      return NextResponse.json(
        { error: 'Missing required fields: organizationId, naziv, stepen, mualimId' },
        { status: 400 }
      );
    }

    const razred = await createRazred(body);
    logger.info(`Created new razred: ${razred.id}`);

    return NextResponse.json(razred, { status: 201 });
  } catch (error) {
    logger.error('Error creating razred:', error);
    return NextResponse.json(
      { error: 'Failed to create razred' },
      { status: 500 }
    );
  }
}
