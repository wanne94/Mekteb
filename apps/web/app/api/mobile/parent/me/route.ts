/**
 * Mobile Parent Profile API Route
 *
 * GET /api/mobile/parent/me - Get current parent's profile
 */

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { logger } from "@/lib/utils/logger";
import {
  verifyJwtToken,
  requireParentRole,
  notFoundResponse,
  internalErrorResponse,
} from "@/lib/middleware/jwt-auth";

/**
 * Response format for parent profile
 */
interface ParentProfileResponse {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  organizationId: string;
  childrenCount: number;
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

    // Verify user has RODITELJ role
    const roleError = requireParentRole(payload);
    if (roleError) {
      return NextResponse.json(
        { error: roleError.error },
        { status: roleError.status }
      );
    }

    // Find parent by userId and organizationId
    const parent = await prisma.parent.findFirst({
      where: {
        userId: payload.userId,
        organizationId: payload.organizationId,
      },
      include: {
        _count: {
          select: {
            children: true,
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

    // Build response
    const response: ParentProfileResponse = {
      id: parent.id,
      firstName: parent.firstName,
      lastName: parent.lastName,
      email: parent.email,
      organizationId: parent.organizationId,
      childrenCount: parent._count.children,
    };

    logger.info(`Parent profile fetched for parentId: ${parent.id}`);

    return NextResponse.json(response);
  } catch (error) {
    logger.error("Error fetching parent profile:", error);
    return internalErrorResponse("Greska prilikom dohvatanja profila");
  }
}
