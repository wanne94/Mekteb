/**
 * Mobile Messages Student Send API Route
 *
 * POST /api/mobile/messages/student-send - Send a message from student to their mualim
 *
 * Body:
 *   - title: string
 *   - content: string
 *
 * Note: Student can only send messages to their assigned mualim (automatically determined)
 */

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { logger } from "@/lib/utils/logger";
import {
  verifyJwtToken,
  requireStudentRole,
  notFoundResponse,
  badRequestResponse,
  internalErrorResponse,
} from "@/lib/middleware/jwt-auth";

/**
 * POST request body
 */
interface SendMessageBody {
  title: string;
  content: string;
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
 * POST /api/mobile/messages/student-send
 * Send a message from student to their mualim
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

    // Verify user has DIJETE role
    const roleError = requireStudentRole(payload);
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
    if (!body.title || body.title.trim().length === 0) {
      return badRequestResponse("Predmet je obavezan");
    }
    if (!body.content || body.content.trim().length === 0) {
      return badRequestResponse("Sadrzaj poruke je obavezan");
    }
    if (body.content.trim().length < 10) {
      return badRequestResponse("Poruka mora imati najmanje 10 karaktera");
    }

    // Find student and their mualim
    const student = await prisma.student.findFirst({
      where: {
        userId: payload.userId,
        organizationId: payload.organizationId,
        status: "ACTIVE",
      },
      include: {
        mualim: {
          select: {
            id: true,
            userId: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });

    if (!student) {
      logger.warn(
        `Student not found for userId: ${payload.userId} in org: ${payload.organizationId}`
      );
      return notFoundResponse("Ucenik nije pronadjen");
    }

    // Check if student has assigned mualim
    if (!student.mualim) {
      logger.warn(`Student ${student.id} has no assigned mualim`);
      return badRequestResponse(
        "Nemate dodijeljenog mualima. Kontaktirajte administratora."
      );
    }

    // Create message to mualim
    const message = await prisma.message.create({
      data: {
        organizationId: payload.organizationId,
        fromUserId: payload.userId,
        toUserId: student.mualim.userId,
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
        id: student.mualim.id,
        firstName: student.mualim.firstName,
        lastName: student.mualim.lastName,
      },
    };

    logger.info(
      `Message sent from student ${student.id} (userId: ${payload.userId}) to mualim ${student.mualim.id}`
    );

    return NextResponse.json(response, { status: 201 });
  } catch (error) {
    logger.error("Error sending student message:", error);
    return internalErrorResponse("Greska prilikom slanja poruke");
  }
}
