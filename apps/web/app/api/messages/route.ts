/**
 * Messages API Route
 *
 * GET /api/messages - Get all messages (with filters)
 * POST /api/messages - Create new message
 */

import { NextRequest, NextResponse } from 'next/server';
import { getMessages, createMessage } from '../../../lib/db/messages';
import { logger } from '../../../lib/utils/logger';

/**
 * GET /api/messages
 * Query params:
 * - organizationId: string (required)
 * - userId?: string (korisnik koji šalje ili prima)
 * - fromUserId?: string (ko šalje)
 * - toUserId?: string (ko prima)
 * - read?: boolean (pročitane/nepročitane)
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
      userId: searchParams.get('userId') || undefined,
      fromUserId: searchParams.get('fromUserId') || undefined,
      toUserId: searchParams.get('toUserId') || undefined,
      read: searchParams.get('read') === 'true'
        ? true
        : searchParams.get('read') === 'false'
        ? false
        : undefined,
    };

    const messages = await getMessages(filter);

    logger.info(`Fetched ${messages.length} messages for org: ${organizationId}`);

    return NextResponse.json(messages);
  } catch (error) {
    logger.error('Error fetching messages:', error);
    return NextResponse.json(
      { error: 'Failed to fetch messages' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/messages
 * Body: CreateMessageInput
 */
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validacija required polja
    if (!body.organizationId || !body.fromUserId || !body.toUserId) {
      return NextResponse.json(
        { error: 'Missing required fields: organizationId, fromUserId, toUserId' },
        { status: 400 }
      );
    }

    if (!body.title || !body.content) {
      return NextResponse.json(
        { error: 'Missing required fields: title, content' },
        { status: 400 }
      );
    }

    const message = await createMessage(body);

    logger.info(`Created new message: ${message.id}`);

    return NextResponse.json(message, { status: 201 });
  } catch (error) {
    logger.error('Error creating message:', error);
    return NextResponse.json(
      { error: 'Failed to create message' },
      { status: 500 }
    );
  }
}
