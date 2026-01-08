/**
 * Mobile Message Mark as Read API Route
 *
 * PATCH /api/mobile/messages/:id/read - Mark message as read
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
  badRequestResponse,
  internalErrorResponse,
} from "@/lib/middleware/jwt-auth";

interface RouteContext {
  params: Promise<{ id: string }>;
}

interface MarkReadResponse {
  success: boolean;
  message: string;
  messageId: string;
  read: boolean;
}

export async function PATCH(request: NextRequest, context: RouteContext) {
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

    // Get message ID from params
    const params = await context.params;
    const messageId = params.id;

    if (!messageId) {
      return badRequestResponse("ID poruke je obavezan");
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

    // Find message and verify it belongs to this user
    const message = await prisma.message.findFirst({
      where: {
        id: messageId,
        toUserId: payload.userId,
        organizationId: payload.organizationId,
      },
    });

    if (!message) {
      return notFoundResponse("Poruka nije pronadjena");
    }

    // If already read, return success without update
    if (message.read) {
      return NextResponse.json({
        success: true,
        message: "Poruka je vec oznacena kao procitana",
        messageId: message.id,
        read: true,
      });
    }

    // Mark message as read
    await prisma.message.update({
      where: { id: messageId },
      data: { read: true },
    });

    logger.info(
      `Message ${messageId} marked as read by userId: ${payload.userId}, role: ${payload.role}`
    );

    const response: MarkReadResponse = {
      success: true,
      message: "Poruka oznacena kao procitana",
      messageId: message.id,
      read: true,
    };

    return NextResponse.json(response);
  } catch (error) {
    logger.error("Error marking message as read:", error);
    return internalErrorResponse("Greska prilikom oznacavanja poruke");
  }
}
