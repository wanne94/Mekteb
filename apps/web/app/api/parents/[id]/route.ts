/**
 * Parent by ID API Route
 */

import { NextRequest, NextResponse } from 'next/server';
import {
  getParentById,
  updateParent,
  deleteParent,
} from '../../../../lib/db/parents';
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

    const parent = await getParentById(id, organizationId);

    if (!parent) {
      return NextResponse.json({ error: 'Parent not found' }, { status: 404 });
    }

    return NextResponse.json(parent);
  } catch (error) {
    logger.error('Error fetching parent:', error);
    return NextResponse.json(
      { error: 'Failed to fetch parent' },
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
    const parent = await updateParent(id, organizationId, body);

    logger.info(`Updated parent: ${id}`);
    return NextResponse.json(parent);
  } catch (error) {
    logger.error('Error updating parent:', error);

    if (error instanceof Error && error.message?.includes('not found')) {
      return NextResponse.json({ error: 'Parent not found' }, { status: 404 });
    }

    return NextResponse.json(
      { error: 'Failed to update parent' },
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

    await deleteParent(id, organizationId);
    logger.info(`Deleted parent: ${id}`);

    return NextResponse.json({ success: true });
  } catch (error) {
    logger.error('Error deleting parent:', error);

    if (error instanceof Error && error.message?.includes('not found')) {
      return NextResponse.json({ error: 'Parent not found' }, { status: 404 });
    }

    return NextResponse.json(
      { error: 'Failed to delete parent' },
      { status: 500 }
    );
  }
}
