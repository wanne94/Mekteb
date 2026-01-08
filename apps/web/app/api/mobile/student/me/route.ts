/**
 * Mobile Student Profile API Route
 *
 * GET /api/mobile/student/me - Get current student's profile and progress
 */

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { logger } from "@/lib/utils/logger";
import {
  verifyJwtToken,
  requireStudentRole,
  unauthorizedResponse,
  notFoundResponse,
  internalErrorResponse,
} from "@/lib/middleware/jwt-auth";

/**
 * Response format for student profile
 */
interface StudentProfileResponse {
  id: string;
  firstName: string;
  lastName: string;
  currentStepen: number;
  profileImage?: string;
  mualim?: {
    id: string;
    firstName: string;
    lastName: string;
  };
  parent?: {
    id: string;
    firstName: string;
    lastName: string;
  };
  progress: {
    totalLessons: number;
    completedLessons: number;
    percentage: number;
  };
  badges: unknown[];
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

    // Verify user has DIJETE role
    const roleError = requireStudentRole(payload);
    if (roleError) {
      return NextResponse.json(
        { error: roleError.error },
        { status: roleError.status }
      );
    }

    // Find student by userId and organizationId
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
            firstName: true,
            lastName: true,
          },
        },
        parent: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
        lessonCompletions: {
          select: {
            lessonId: true,
          },
        },
      },
    });

    if (!student) {
      logger.warn(
        `Student not found for userId: ${payload.userId} in org: ${payload.organizationId}`
      );
      return notFoundResponse("Učenik nije pronađen");
    }

    // Count total lessons for student's stepen
    const totalLessons = await prisma.lesson.count({
      where: {
        stepen: student.stepen,
      },
    });

    // Count completed lessons for this student's stepen
    const completedLessons = await prisma.lessonCompletion.count({
      where: {
        studentId: student.id,
        lesson: {
          stepen: student.stepen,
        },
      },
    });

    // Calculate progress percentage
    const progressPercentage =
      totalLessons > 0
        ? Math.round((completedLessons / totalLessons) * 100)
        : 0;

    // Build response
    const response: StudentProfileResponse = {
      id: student.id,
      firstName: student.firstName,
      lastName: student.lastName,
      currentStepen: student.stepen,
      profileImage: student.profileImage || undefined,
      mualim: student.mualim
        ? {
            id: student.mualim.id,
            firstName: student.mualim.firstName,
            lastName: student.mualim.lastName,
          }
        : undefined,
      parent: student.parent
        ? {
            id: student.parent.id,
            firstName: student.parent.firstName,
            lastName: student.parent.lastName,
          }
        : undefined,
      progress: {
        totalLessons,
        completedLessons,
        percentage: progressPercentage,
      },
      badges: Array.isArray(student.badges) ? student.badges : [],
    };

    logger.info(`Student profile fetched for studentId: ${student.id}`);

    return NextResponse.json(response);
  } catch (error) {
    logger.error("Error fetching student profile:", error);
    return internalErrorResponse("Greška prilikom dohvatanja profila");
  }
}
