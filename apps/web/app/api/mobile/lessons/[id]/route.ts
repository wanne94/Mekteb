/**
 * Mobile Lesson Detail API Route
 *
 * GET /api/mobile/lessons/:id - Get lesson details with materials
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
 * Response format for lesson detail
 */
interface LessonMaterial {
  id: string;
  title: string;
  type: "IMAGE" | "PDF" | "TEXT" | "LINK";
  description?: string;
  content?: string;
  fileUrl?: string;
  thumbnailUrl?: string;
}

interface LessonDetailResponse {
  id: string;
  title: string;
  stepen: number;
  orderIndex: number;
  materials: LessonMaterial[];
  completed: boolean;
  completedAt?: string;
}

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function GET(request: NextRequest, context: RouteContext) {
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

    // Get lesson ID from params
    const params = await context.params;
    const lessonId = params.id;

    if (!lessonId) {
      return NextResponse.json(
        { error: "ID lekcije je obavezan" },
        { status: 400 }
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

    // Fetch lesson with materials and completion status
    const lesson = await prisma.lesson.findUnique({
      where: {
        id: lessonId,
      },
      include: {
        learningMaterials: {
          where: {
            organizationId: payload.organizationId,
          },
          select: {
            id: true,
            title: true,
            type: true,
            description: true,
            content: true,
            fileUrl: true,
            thumbnailUrl: true,
          },
          orderBy: {
            createdAt: "asc",
          },
        },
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

    if (!lesson) {
      return notFoundResponse("Lekcija nije pronađena");
    }

    // Check if lesson is accessible to student (same stepen or lower)
    // Students can view lessons from their current stepen or below
    if (lesson.stepen > student.stepen) {
      logger.warn(
        `Student ${student.id} attempted to access lesson from higher stepen`
      );
      return NextResponse.json(
        { error: "Nemate pristup ovoj lekciji" },
        { status: 403 }
      );
    }

    // Build response
    const completion = lesson.lessonCompletions[0];
    const response: LessonDetailResponse = {
      id: lesson.id,
      title: lesson.title,
      stepen: lesson.stepen,
      orderIndex: lesson.orderIndex,
      materials: lesson.learningMaterials.map((material) => ({
        id: material.id,
        title: material.title,
        type: material.type,
        description: material.description || undefined,
        content: material.content || undefined,
        fileUrl: material.fileUrl || undefined,
        thumbnailUrl: material.thumbnailUrl || undefined,
      })),
      completed: !!completion,
      completedAt: completion?.completedAt.toISOString(),
    };

    logger.info(
      `Lesson detail fetched for lessonId: ${lessonId}, studentId: ${student.id}`
    );

    return NextResponse.json(response);
  } catch (error) {
    logger.error("Error fetching lesson detail:", error);
    return internalErrorResponse("Greška prilikom dohvatanja lekcije");
  }
}
