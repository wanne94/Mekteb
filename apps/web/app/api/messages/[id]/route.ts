/**
 * Messages API Route - Individual Message
 *
 * GET /api/messages/[id] - Get message by ID
 * DELETE /api/messages/[id] - Delete message
 */

import { NextRequest, NextResponse } from 'next/server';
import { getMessageById, deleteMessage } from '../../../../lib/db/messages';
import { logger } from '../../../../lib/utils/logger';

/**
 * GET /api/messages/[id]
 * Query params:
 * - organizationId: string (required)
 */
export async function GET(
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

    const message = await getMessageById(id, organizationId);

    if (!message) {
      return NextResponse.json(
        { error: 'Message not found' },
        { status: 404 }
      );
    }

    logger.info(`Fetched message: ${id}`);

    return NextResponse.json(message);
  } catch (error) {
    logger.error('Error fetching message:', error);
    return NextResponse.json(
      { error: 'Failed to fetch message' },
      { status: 500 }
    );
  }
}

/**
 * DELETE /api/messages/[id]
 * Query params:
 * - organizationId: string (required)
 */
export async function DELETE(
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

    await deleteMessage(id, organizationId);

    logger.info(`Deleted message: ${id}`);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (error) {
    logger.error('Error deleting message:', error);

    if (error instanceof Error && error.message?.includes('not found')) {
      return NextResponse.json(
        { error: 'Message not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to delete message' },
      { status: 500 }
    );
  }
}
