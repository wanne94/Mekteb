/**
 * Mobile Messages Send API Route
 *
 * POST /api/mobile/messages/send - Send a message to a mualim
 *
 * Body:
 *   - toUserId: string (Mualim's userId)
 *   - title: string
 *   - content: string
 *   - relatedChildId?: string (optional, for context)
 */

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { logger } from "@/lib/utils/logger";
import {
  verifyJwtToken,
  requireParentRole,
  notFoundResponse,
  unauthorizedResponse,
  badRequestResponse,
  internalErrorResponse,
} from "@/lib/middleware/jwt-auth";

/**
 * POST request body
 */
interface SendMessageBody {
  toUserId: string;
  title: string;
  content: string;
  relatedChildId?: string;
}

/**
 * Response format for sent message
 */
interface SentMessageResponse {
  id: string;
  toUserId: string;
  title: string;
  content: string;
  createdAt: string;
  recipient: {
    id: string;
    firstName: string;
    lastName: string;
  };
}

/**
 * POST /api/mobile/messages/send
 * Send a message to a mualim
 */
export async function POST(request: NextRequest) {
  try {
    // Verify JWT token
    const authResult = verifyJwtToken(request);
    if (!authResult.success) {
      return NextResponse.json(
        { error: authResult.error },
        { status: authResult.status }
      );
    }

    const { payload } = authResult;

    // Verify user has RODITELJ role
    const roleError = requireParentRole(payload);
    if (roleError) {
      return NextResponse.json(
        { error: roleError.error },
        { status: roleError.status }
      );
    }

    // Parse request body
    let body: SendMessageBody;
    try {
      body = await request.json();
    } catch {
      return badRequestResponse("Nevazeci JSON format");
    }

    // Validate required fields
    if (!body.toUserId) {
      return badRequestResponse("toUserId je obavezan");
    }
    if (!body.title || body.title.trim().length === 0) {
      return badRequestResponse("title je obavezan");
    }
    if (!body.content || body.content.trim().length === 0) {
      return badRequestResponse("content je obavezan");
    }

    // Find parent
    const parent = await prisma.parent.findFirst({
      where: {
        userId: payload.userId,
        organizationId: payload.organizationId,
      },
      select: {
        id: true,
        children: {
          select: {
            id: true,
            mualimId: true,
          },
        },
      },
    });

    if (!parent) {
      logger.warn(
        `Parent not found for userId: ${payload.userId} in org: ${payload.organizationId}`
      );
      return notFoundResponse("Roditelj nije pronadjen");
    }

    // Verify recipient exists and is a mualim in the same organization
    const recipientMualim = await prisma.mualim.findFirst({
      where: {
        userId: body.toUserId,
        organizationId: payload.organizationId,
      },
      include: {
        user: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });

    if (!recipientMualim) {
      logger.warn(
        `Recipient mualim not found for userId: ${body.toUserId} in org: ${payload.organizationId}`
      );
      return notFoundResponse("Mualim nije pronadjen");
    }

    // If relatedChildId provided, verify ownership
    if (body.relatedChildId) {
      const childrenIds = parent.children.map((c) => c.id);
      if (!childrenIds.includes(body.relatedChildId)) {
        return unauthorizedResponse("Nemate pristup navedenom djetetu");
      }
    }

    // Create message
    const message = await prisma.message.create({
      data: {
        organizationId: payload.organizationId,
        fromUserId: payload.userId,
        toUserId: body.toUserId,
        title: body.title.trim(),
        content: body.content.trim(),
        read: false,
      },
    });

    // Build response
    const response: SentMessageResponse = {
      id: message.id,
      toUserId: message.toUserId,
      title: message.title,
      content: message.content,
      createdAt: message.createdAt.toISOString(),
      recipient: {
        id: recipientMualim.user.id,
        firstName: recipientMualim.user.firstName,
        lastName: recipientMualim.user.lastName,
      },
    };

    logger.info(
      `Message sent from userId: ${payload.userId} to userId: ${body.toUserId}`
    );

    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    logger.error("Error sending message:", error);
    return internalErrorResponse("Greska prilikom slanja poruke");
  }
}
