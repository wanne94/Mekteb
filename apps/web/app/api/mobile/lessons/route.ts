/**
 * Mobile Lessons List API Route
 *
 * GET /api/mobile/lessons - Get lessons for student with progress status
 * Query params:
 *   - stepen: Filter by stepen (optional, defaults to student's current stepen)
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
 * Response format for lesson item
 */
interface LessonListItem {
  id: string;
  title: string;
  stepen: number;
  orderIndex: number;
  completed: boolean;
  completedAt?: string;
}

interface LessonsListResponse {
  lessons: LessonListItem[];
  meta: {
    total: number;
    completed: number;
    stepen: number;
    percentage: number;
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

    // Verify user has DIJETE role
    const roleError = requireStudentRole(payload);
    if (roleError) {
      return NextResponse.json(
        { error: roleError.error },
        { status: roleError.status }
      );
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
        stepen: true,
      },
    });

    if (!student) {
      logger.warn(
        `Student not found for userId: ${payload.userId} in org: ${payload.organizationId}`
      );
      return notFoundResponse("Učenik nije pronađen");
    }

    // Get stepen from query params or use student's current stepen
    const { searchParams } = new URL(request.url);
    const stepenParam = searchParams.get("stepen");
    const stepen = stepenParam ? parseInt(stepenParam) : student.stepen;

    // Validate stepen
    if (isNaN(stepen) || stepen < 1 || stepen > 4) {
      return NextResponse.json(
        { error: "Nevažeći stepen. Dozvoljene vrijednosti: 1, 2, 3, 4" },
        { status: 400 }
      );
    }

    // Fetch all lessons for the stepen with completion status
    const lessons = await prisma.lesson.findMany({
      where: {
        stepen,
      },
      orderBy: {
        orderIndex: "asc",
      },
      include: {
        lessonCompletions: {
          where: {
            studentId: student.id,
          },
          select: {
            completedAt: true,
          },
        },
      },
    });

    // Map lessons to response format
    const lessonItems: LessonListItem[] = lessons.map((lesson) => {
      const completion = lesson.lessonCompletions[0];
      return {
        id: lesson.id,
        title: lesson.title,
        stepen: lesson.stepen,
        orderIndex: lesson.orderIndex,
        completed: !!completion,
        completedAt: completion?.completedAt.toISOString(),
      };
    });

    // Calculate stats
    const completedCount = lessonItems.filter((l) => l.completed).length;
    const percentage =
      lessons.length > 0
        ? Math.round((completedCount / lessons.length) * 100)
        : 0;

    const response: LessonsListResponse = {
      lessons: lessonItems,
      meta: {
        total: lessons.length,
        completed: completedCount,
        stepen,
        percentage,
      },
    };

    logger.info(
      `Lessons list fetched for studentId: ${student.id}, stepen: ${stepen}`
    );

    return NextResponse.json(response);
  } catch (error) {
    logger.error("Error fetching lessons list:", error);
    return internalErrorResponse("Greška prilikom dohvatanja lekcija");
  }
}
