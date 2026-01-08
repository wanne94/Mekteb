/**
 * Mobile Messages List API Route
 *
 * GET /api/mobile/messages - Get messages for student or parent
 * Query params:
 *   - read: Filter by read status (true/false) - optional
 *
 * Supports both DIJETE and RODITELJ roles
 */

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { logger } from "@/lib/utils/logger";
import {
  verifyJwtToken,
  notFoundResponse,
  unauthorizedResponse,
  internalErrorResponse,
} from "@/lib/middleware/jwt-auth";

/**
 * Response format for message item
 */
interface MessageListItem {
  id: string;
  title: string;
  content: string;
  read: boolean;
  createdAt: string;
  sender: {
    id: string;
    firstName: string;
    lastName: string;
  };
}

interface MessagesListResponse {
  messages: MessageListItem[];
  meta: {
    total: number;
    unread: number;
  };
}

export async function GET(request: NextRequest) {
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

    // Verify user has DIJETE or RODITELJ role
    if (payload.role !== "DIJETE" && payload.role !== "RODITELJ") {
      return unauthorizedResponse("Pristup dozvoljen samo ucenicima i roditeljima");
    }

    // Get read filter from query params
    const { searchParams } = new URL(request.url);
    const readParam = searchParams.get("read");

    // Parse read filter
    let readFilter: boolean | undefined;
    if (readParam !== null) {
      readFilter = readParam === "true";
    }

    // Verify user exists based on role
    if (payload.role === "DIJETE") {
      const student = await prisma.student.findFirst({
        where: {
          userId: payload.userId,
          organizationId: payload.organizationId,
          status: "ACTIVE",
        },
        select: {
          id: true,
        },
      });

      if (!student) {
        logger.warn(
          `Student not found for userId: ${payload.userId} in org: ${payload.organizationId}`
        );
        return notFoundResponse("Ucenik nije pronadjen");
      }
    } else if (payload.role === "RODITELJ") {
      const parent = await prisma.parent.findFirst({
        where: {
          userId: payload.userId,
          organizationId: payload.organizationId,
        },
        select: {
          id: true,
        },
      });

      if (!parent) {
        logger.warn(
          `Parent not found for userId: ${payload.userId} in org: ${payload.organizationId}`
        );
        return notFoundResponse("Roditelj nije pronadjen");
      }
    }

    // Build where clause for messages
    const whereClause: {
      toUserId: string;
      organizationId: string;
      read?: boolean;
    } = {
      toUserId: payload.userId,
      organizationId: payload.organizationId,
    };

    if (readFilter !== undefined) {
      whereClause.read = readFilter;
    }

    // Fetch messages sent to this user
    const messages = await prisma.message.findMany({
      where: whereClause,
      orderBy: {
        createdAt: "desc",
      },
      include: {
        fromUser: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });

    // Count unread messages (regardless of filter)
    const unreadCount = await prisma.message.count({
      where: {
        toUserId: payload.userId,
        organizationId: payload.organizationId,
        read: false,
      },
    });

    // Map messages to response format
    const messageItems: MessageListItem[] = messages.map((msg) => ({
      id: msg.id,
      title: msg.title,
      content: msg.content,
      read: msg.read,
      createdAt: msg.createdAt.toISOString(),
      sender: {
        id: msg.fromUser.id,
        firstName: msg.fromUser.firstName,
        lastName: msg.fromUser.lastName,
      },
    }));

    const response: MessagesListResponse = {
      messages: messageItems,
      meta: {
        total: messages.length,
        unread: unreadCount,
      },
    };

    logger.info(
      `Messages list fetched for userId: ${payload.userId}, role: ${payload.role}, count: ${messages.length}`
    );

    return NextResponse.json(response);
  } catch (error) {
    logger.error("Error fetching messages list:", error);
    return internalErrorResponse("Greska prilikom dohvatanja poruka");
  }
}
