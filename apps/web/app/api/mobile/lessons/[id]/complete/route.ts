/**
 * Mobile Lesson Complete API Route
 *
 * PATCH /api/mobile/lessons/:id/complete - Mark lesson as completed
 *
 * Note: In the Mekteb system, lessons are typically marked as complete by the mualim.
 * This endpoint allows students to self-mark lessons for tracking purposes,
 * but the completion requires mualim verification in the full workflow.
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

interface RouteContext {
  params: Promise<{ id: string }>;
}

interface CompleteResponse {
  success: boolean;
  message: string;
  lessonId: string;
  completedAt: string;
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
      return badRequestResponse("ID lekcije je obavezan");
    }

    // Find student with mualim info
    const student = await prisma.student.findFirst({
      where: {
        userId: payload.userId,
        organizationId: payload.organizationId,
        status: "ACTIVE",
      },
      select: {
        id: true,
        stepen: true,
        mualimId: true,
      },
    });

    if (!student) {
      logger.warn(
        `Student not found for userId: ${payload.userId} in org: ${payload.organizationId}`
      );
      return notFoundResponse("Učenik nije pronađen");
    }

    // Check if student has assigned mualim
    if (!student.mualimId) {
      return badRequestResponse(
        "Nemate dodijeljenog mualima. Kontaktirajte administratora."
      );
    }

    // Fetch lesson
    const lesson = await prisma.lesson.findUnique({
      where: {
        id: lessonId,
      },
    });

    if (!lesson) {
      return notFoundResponse("Lekcija nije pronađena");
    }

    // Check if lesson is accessible to student
    if (lesson.stepen > student.stepen) {
      logger.warn(
        `Student ${student.id} attempted to complete lesson from higher stepen`
      );
      return NextResponse.json(
        { error: "Ne možete završiti lekciju iz višeg stepena" },
        { status: 403 }
      );
    }

    // Check if already completed
    const existingCompletion = await prisma.lessonCompletion.findUnique({
      where: {
        studentId_lessonId: {
          studentId: student.id,
          lessonId: lessonId,
        },
      },
    });

    if (existingCompletion) {
      return NextResponse.json({
        success: true,
        message: "Lekcija je već označena kao završena",
        lessonId: lessonId,
        completedAt: existingCompletion.completedAt.toISOString(),
      });
    }

    // Create lesson completion record
    // Note: Using student's assigned mualim for the completion
    const completion = await prisma.lessonCompletion.create({
      data: {
        studentId: student.id,
        lessonId: lessonId,
        mualimId: student.mualimId,
        notes: "Samoprocjena - označeno od strane učenika",
      },
    });

    logger.info(
      `Lesson ${lessonId} marked as complete by student ${student.id}`
    );

    const response: CompleteResponse = {
      success: true,
      message: "Lekcija uspješno označena kao završena",
      lessonId: lessonId,
      completedAt: completion.completedAt.toISOString(),
    };

    return NextResponse.json(response);
  } catch (error) {
    logger.error("Error completing lesson:", error);
    return internalErrorResponse("Greška prilikom označavanja lekcije");
  }
}
