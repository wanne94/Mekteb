/**
 * Mobile Mualim Profile API Route
 *
 * GET /api/mobile/mualim/[id] - Get mualim profile by ID
 *
 * Accessible by: DIJETE, RODITELJ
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
 * Response format for mualim profile
 */
interface MualimProfileResponse {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  profileImage?: string;
}

/**
 * GET /api/mobile/mualim/[id]
 * Get mualim profile by ID
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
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

    const { id: mualimId } = await params;

    // Find mualim by ID in the same organization
    const mualim = await prisma.mualim.findFirst({
      where: {
        id: mualimId,
        organizationId: payload.organizationId,
      },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        phone: true,
        profileImage: true,
      },
    });

    if (!mualim) {
      logger.warn(
        `Mualim not found for id: ${mualimId} in org: ${payload.organizationId}`
      );
      return notFoundResponse("Mualim nije pronadjen");
    }

    // Build response
    const response: MualimProfileResponse = {
      id: mualim.id,
      firstName: mualim.firstName,
      lastName: mualim.lastName,
      email: mualim.email,
      phone: mualim.phone || undefined,
      profileImage: mualim.profileImage || undefined,
    };

    logger.info(
      `Mualim profile fetched for mualimId: ${mualimId} by userId: ${payload.userId}`
    );

    return NextResponse.json(response);
  } catch (error) {
    logger.error("Error fetching mualim profile:", error);
    return internalErrorResponse("Greska prilikom dohvatanja profila mualima");
  }
}
