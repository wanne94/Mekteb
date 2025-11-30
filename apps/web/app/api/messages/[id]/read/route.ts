/**
 * Messages API Route - Mark as Read
 *
 * PUT /api/messages/[id]/read - Mark message as read
 */

import { NextRequest, NextResponse } from 'next/server';
import { markMessageAsRead } from '../../../../../lib/db/messages';
import { logger } from '../../../../../lib/utils/logger';

/**
 * PUT /api/messages/[id]/read
 * Query params:
 * - organizationId: string (required)
 */
export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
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

    const message = await markMessageAsRead(id, organizationId);

    logger.info(`Marked message as read: ${id}`);

    return NextResponse.json(message);
  } catch (error) {
    logger.error('Error marking message as read:', error);

    if (error instanceof Error && error.message?.includes('not found')) {
      return NextResponse.json(
        { error: 'Message not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to mark message as read' },
      { status: 500 }
    );
  }
}
