/**
 * Mualim by ID API Route
 */

import { NextRequest, NextResponse } from 'next/server';
import {
  getMualimById,
  updateMualim,
  deleteMualim,
  getMualimStudents,
} from '../../../../lib/db/mualims';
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

    const mualim = await getMualimById(id, organizationId);

    if (!mualim) {
      return NextResponse.json({ error: 'Mualim not found' }, { status: 404 });
    }

    return NextResponse.json(mualim);
  } catch (error) {
    logger.error('Error fetching mualim:', error);
    return NextResponse.json(
      { error: 'Failed to fetch mualim' },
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
    const mualim = await updateMualim(id, organizationId, body);

    logger.info(`Updated mualim: ${id}`);
    return NextResponse.json(mualim);
  } catch (error) {
    logger.error('Error updating mualim:', error);

    if (error instanceof Error && error.message?.includes('not found')) {
      return NextResponse.json({ error: 'Mualim not found' }, { status: 404 });
    }

    return NextResponse.json(
      { error: 'Failed to update mualim' },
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

    await deleteMualim(id, organizationId);
    logger.info(`Deleted mualim: ${id}`);

    return NextResponse.json({ success: true });
  } catch (error) {
    logger.error('Error deleting mualim:', error);

    if (error instanceof Error && error.message?.includes('not found')) {
      return NextResponse.json({ error: 'Mualim not found' }, { status: 404 });
    }

    return NextResponse.json(
      { error: 'Failed to delete mualim' },
      { status: 500 }
    );
  }
}
