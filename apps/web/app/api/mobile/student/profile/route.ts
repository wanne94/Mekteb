/**
 * Mobile Student Profile Update API Route
 *
 * PATCH /api/mobile/student/profile - Update student profile
 *
 * Body:
 *   - profileImage?: string (URL to profile image)
 *
 * Note: Students can only update their profile image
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
 * PATCH request body
 */
interface UpdateProfileBody {
  profileImage?: string;
}

/**
 * Response format for updated profile
 */
interface UpdatedProfileResponse {
  id: string;
  firstName: string;
  lastName: string;
  profileImage?: string;
  message: string;
}

/**
 * PATCH /api/mobile/student/profile
 * Update student profile (profile image only)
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

    // Verify user has DIJETE role
    const roleError = requireStudentRole(payload);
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

    // Find student
    const student = await prisma.student.findFirst({
      where: {
        userId: payload.userId,
        organizationId: payload.organizationId,
        status: "ACTIVE",
      },
      select: {
        id: true,
        firstName: true,
        lastName: true,
        profileImage: true,
      },
    });

    if (!student) {
      logger.warn(
        `Student not found for userId: ${payload.userId} in org: ${payload.organizationId}`
      );
      return notFoundResponse("Ucenik nije pronadjen");
    }

    // Build update data
    const updateData: { profileImage?: string | null } = {};

    if (body.profileImage !== undefined) {
      updateData.profileImage = body.profileImage || null;
    }

    // Check if there's anything to update
    if (Object.keys(updateData).length === 0) {
      return badRequestResponse("Nema podataka za azuriranje");
    }

    // Update student profile
    const updatedStudent = await prisma.student.update({
      where: {
        id: student.id,
      },
      data: updateData,
      select: {
        id: true,
        firstName: true,
        lastName: true,
        profileImage: true,
      },
    });

    // Build response
    const response: UpdatedProfileResponse = {
      id: updatedStudent.id,
      firstName: updatedStudent.firstName,
      lastName: updatedStudent.lastName,
      profileImage: updatedStudent.profileImage || undefined,
      message: "Profil uspjesno azuriran",
    };

    logger.info(`Student profile updated for studentId: ${student.id}`);

    return NextResponse.json(response);
  } catch (error) {
    logger.error("Error updating student profile:", error);
    return internalErrorResponse("Greska prilikom azuriranja profila");
  }
}
