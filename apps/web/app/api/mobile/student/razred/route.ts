/**
 * Mobile Student Razred API Route
 *
 * GET /api/mobile/student/razred - Get student's class information
 *
 * Returns:
 * - razred: Class info (id, name, stepen)
 * - mualim: Teacher info (id, firstName, lastName, email)
 * - drugovi: List of classmates (excluding current student)
 */

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { logger } from "@/lib/utils/logger";
import {
  verifyJwtToken,
  requireStudentRole,
  notFoundResponse,
  internalErrorResponse,
} from "@/lib/middleware/jwt-auth";

/**
 * Response format for razred endpoint
 */
interface RazredResponse {
  razred: {
    id: string;
    name: string;
    stepen: number;
  };
  mualim: {
    id: string;
    firstName: string;
    lastName: string;
    email: string;
  };
  drugovi: Array<{
    id: string;
    firstName: string;
    lastName: string;
    profileImage?: string;
  }>;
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

    // Find RazredStudent entry for this student
    const razredStudent = await prisma.razredStudent.findFirst({
      where: {
        studentId: student.id,
      },
      include: {
        razred: {
          include: {
            mualim: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
                email: true,
              },
            },
          },
        },
      },
    });

    if (!razredStudent) {
      logger.warn(`Student ${student.id} is not enrolled in any razred`);
      return notFoundResponse("Ucenik nije upisan u razred");
    }

    // Get all students in the same razred (excluding current student)
    const classmates = await prisma.razredStudent.findMany({
      where: {
        razredId: razredStudent.razredId,
        studentId: {
          not: student.id,
        },
      },
      include: {
        student: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
            profileImage: true,
            status: true,
          },
        },
      },
    });

    // Filter only active students
    const activeClassmates = classmates
      .filter((rs) => rs.student.status === "ACTIVE")
      .map((rs) => ({
        id: rs.student.id,
        firstName: rs.student.firstName,
        lastName: rs.student.lastName,
        profileImage: rs.student.profileImage || undefined,
      }));

    // Build response
    const response: RazredResponse = {
      razred: {
        id: razredStudent.razred.id,
        name: razredStudent.razred.naziv,
        stepen: razredStudent.razred.stepen,
      },
      mualim: {
        id: razredStudent.razred.mualim.id,
        firstName: razredStudent.razred.mualim.firstName,
        lastName: razredStudent.razred.mualim.lastName,
        email: razredStudent.razred.mualim.email,
      },
      drugovi: activeClassmates,
    };

    logger.info(
      `Razred info fetched for studentId: ${student.id}, razredId: ${razredStudent.razredId}`
    );

    return NextResponse.json(response);
  } catch (error) {
    logger.error("Error fetching razred info:", error);
    return internalErrorResponse("Greska prilikom dohvatanja razreda");
  }
}
