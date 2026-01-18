/**
 * Messages API Route
 *
 * GET /api/messages - Get all messages (with filters)
 * POST /api/messages - Create new message
 *
 * Authentication: Required
 * Authorization:
 *   - GET: MODERATOR sees all; others see only their messages
 *   - POST: All authenticated members can send messages
 */

import { NextRequest, NextResponse } from 'next/server';
import { getMessages, createMessage } from '../../../lib/db/messages';
import { logger } from '../../../lib/utils/logger';
import {
  withOrgAuth,
  type AuthenticatedRequest,
  type OrganizationAccess,
} from '../../../lib/middleware/api-auth';

/**
 * GET /api/messages
 * Query params:
 * - organizationId: string (required)
 * - userId?: string (korisnik koji šalje ili prima)
 * - fromUserId?: string (ko šalje)
 * - toUserId?: string (ko prima)
 * - read?: boolean (pročitane/nepročitane)
 */
async function handleGET(
  request: NextRequest,
  auth: AuthenticatedRequest,
  orgAccess: OrganizationAccess
): Promise<NextResponse> {
  try {
    const { searchParams } = request.nextUrl;

    // Build base filter
    let filter: {
      organizationId: string;
      userId?: string;
      fromUserId?: string;
      toUserId?: string;
      read?: boolean;
    } = {
      organizationId: orgAccess.organizationId,
      fromUserId: searchParams.get('fromUserId') || undefined,
      toUserId: searchParams.get('toUserId') || undefined,
      read: searchParams.get('read') === 'true'
        ? true
        : searchParams.get('read') === 'false'
        ? false
        : undefined,
    };

    // Role-based filtering
    if (orgAccess.role !== 'MODERATOR' && auth.globalRole !== 'SUPER_ADMIN') {
      // Non-moderators can only see their own messages
      filter.userId = auth.userId;
    } else {
      // Moderators can use the userId filter if provided
      const userIdParam = searchParams.get('userId');
      if (userIdParam) {
        filter.userId = userIdParam;
      }
    }

    const messages = await getMessages(filter);

    logger.info(
      `User ${auth.userId} fetched ${messages.length} messages for org: ${orgAccess.organizationId}`
    );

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
async function handlePOST(
  request: NextRequest,
  auth: AuthenticatedRequest,
  orgAccess: OrganizationAccess
): Promise<NextResponse> {
  try {
    const body = await request.json();

    // Validacija required polja
    if (!body.toUserId) {
      return NextResponse.json(
        { error: 'Missing required field: toUserId' },
        { status: 400 }
      );
    }

    if (!body.title || !body.content) {
      return NextResponse.json(
        { error: 'Missing required fields: title, content' },
        { status: 400 }
      );
    }

    // Create message with auth context
    const messageData = {
      organizationId: orgAccess.organizationId,
      fromUserId: auth.userId, // Always use the authenticated user
      toUserId: body.toUserId,
      title: body.title,
      content: body.content,
    };

    const message = await createMessage(messageData);

    logger.info(`User ${auth.userId} created new message: ${message.id}`);

    return NextResponse.json(message, { status: 201 });
  } catch (error) {
    logger.error('Error creating message:', error);
    return NextResponse.json(
      { error: 'Failed to create message' },
      { status: 500 }
    );
  }
}

export const GET = withOrgAuth(handleGET);
export const POST = withOrgAuth(handlePOST);
