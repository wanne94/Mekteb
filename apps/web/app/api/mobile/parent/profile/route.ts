/**
 * Mobile Parent Profile Update API Route
 *
 * PATCH /api/mobile/parent/profile - Update parent profile
 *
 * Body:
 *   - firstName?: string
 *   - lastName?: string
 *   - phone?: string
 *   - profileImage?: string (URL to profile image)
 */

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { logger } from "@/lib/utils/logger";
import {
  verifyJwtToken,
  requireParentRole,
  notFoundResponse,
  badRequestResponse,
  internalErrorResponse,
} from "@/lib/middleware/jwt-auth";

/**
 * PATCH request body
 */
interface UpdateProfileBody {
  firstName?: string;
  lastName?: string;
  phone?: string;
  profileImage?: string;
}

/**
 * Response format for updated profile
 */
interface UpdatedProfileResponse {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  profileImage?: string;
  message: string;
}

/**
 * PATCH /api/mobile/parent/profile
 * Update parent profile
 */
export async function PATCH(request: NextRequest) {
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
    let body: UpdateProfileBody;
    try {
      body = await request.json();
    } catch {
      return badRequestResponse("Nevazeci JSON format");
    }

    // Validate fields
    if (body.firstName !== undefined && body.firstName.trim().length < 2) {
      return badRequestResponse("Ime mora imati najmanje 2 karaktera");
    }

    if (body.lastName !== undefined && body.lastName.trim().length < 2) {
      return badRequestResponse("Prezime mora imati najmanje 2 karaktera");
    }

    if (body.phone !== undefined && body.phone !== null && body.phone !== "") {
      // Basic phone validation - allow digits, +, -, spaces, parentheses
      const phoneRegex = /^[\d\s\-+()]+$/;
      if (!phoneRegex.test(body.phone)) {
        return badRequestResponse("Nevazeci format telefona");
      }
    }

    // Validate profileImage URL if provided
    if (body.profileImage !== undefined) {
      if (body.profileImage !== null && body.profileImage !== "") {
        try {
          new URL(body.profileImage);
        } catch {
          return badRequestResponse("Nevazeci URL za sliku profila");
        }
      }
    }

    // Find parent
    const parent = await prisma.parent.findFirst({
      where: {
        userId: payload.userId,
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

    if (!parent) {
      logger.warn(
        `Parent not found for userId: ${payload.userId} in org: ${payload.organizationId}`
      );
      return notFoundResponse("Roditelj nije pronadjen");
    }

    // Build update data
    const updateData: {
      firstName?: string;
      lastName?: string;
      phone?: string | null;
      profileImage?: string | null;
    } = {};

    if (body.firstName !== undefined) {
      updateData.firstName = body.firstName.trim();
    }

    if (body.lastName !== undefined) {
      updateData.lastName = body.lastName.trim();
    }

    if (body.phone !== undefined) {
      updateData.phone = body.phone?.trim() || null;
    }

    if (body.profileImage !== undefined) {
      updateData.profileImage = body.profileImage || null;
    }

    // Check if there's anything to update
    if (Object.keys(updateData).length === 0) {
      return badRequestResponse("Nema podataka za azuriranje");
    }

    // Update parent profile
    const updatedParent = await prisma.parent.update({
      where: {
        id: parent.id,
      },
      data: updateData,
      select: {
        id: true,
        firstName: true,
        lastName: true,
        email: true,
        phone: true,
        profileImage: true,
      },
    });

    // Build response
    const response: UpdatedProfileResponse = {
      id: updatedParent.id,
      firstName: updatedParent.firstName,
      lastName: updatedParent.lastName,
      email: updatedParent.email,
      phone: updatedParent.phone || undefined,
      profileImage: updatedParent.profileImage || undefined,
      message: "Profil uspjesno azuriran",
    };

    logger.info(`Parent profile updated for parentId: ${parent.id}`);

    return NextResponse.json(response);
  } catch (error) {
    logger.error("Error updating parent profile:", error);
    return internalErrorResponse("Greska prilikom azuriranja profila");
  }
}
