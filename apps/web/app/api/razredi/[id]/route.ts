/**
 * Razred by ID API Route
 */

import { NextRequest, NextResponse } from 'next/server';
import {
  getRazredById,
  updateRazred,
  deleteRazred,
} from '../../../../lib/db/razredi';
import { logger } from '../../../../lib/utils/logger';

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const { searchParams } = request.nextUrl;
    const organizationId = searchParams.get('organizationId');

    if (!organizationId) {
      return NextResponse.json(
        { error: 'organizationId is required' },
        { status: 400 }
      );
    }

    const razred = await getRazredById(id, organizationId);

    if (!razred) {
      return NextResponse.json({ error: 'Razred not found' }, { status: 404 });
    }

    return NextResponse.json(razred);
  } catch (error) {
    logger.error('Error fetching razred:', error);
    return NextResponse.json(
      { error: 'Failed to fetch razred' },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const { searchParams } = request.nextUrl;
    const organizationId = searchParams.get('organizationId');

    if (!organizationId) {
      return NextResponse.json(
        { error: 'organizationId is required' },
        { status: 400 }
      );
    }

    const body = await request.json();
    const razred = await updateRazred(id, organizationId, body);

    logger.info(`Updated razred: ${id}`);
    return NextResponse.json(razred);
  } catch (error) {
    logger.error('Error updating razred:', error);

    if (error instanceof Error && error.message?.includes('not found')) {
      return NextResponse.json({ error: 'Razred not found' }, { status: 404 });
    }

    return NextResponse.json(
      { error: 'Failed to update razred' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest, context: RouteContext) {
  try {
    const { id } = await context.params;
    const { searchParams } = request.nextUrl;
    const organizationId = searchParams.get('organizationId');

    if (!organizationId) {
      return NextResponse.json(
        { error: 'organizationId is required' },
        { status: 400 }
      );
    }

    await deleteRazred(id, organizationId);
    logger.info(`Deleted razred: ${id}`);

    return NextResponse.json({ success: true });
  } catch (error) {
    logger.error('Error deleting razred:', error);

    if (error instanceof Error && error.message?.includes('not found')) {
      return NextResponse.json({ error: 'Razred not found' }, { status: 404 });
    }

    return NextResponse.json(
      { error: 'Failed to delete razred' },
      { status: 500 }
    );
  }
}
