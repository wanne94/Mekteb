/**
 * Mobile Quizzes List API Route
 *
 * GET /api/mobile/quizzes - Get quizzes available to student
 * Query params:
 *   - status: Filter by status (PENDING, IN_PROGRESS, COMPLETED) - optional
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
 * Quiz status types for filtering
 */
type QuizStatus = "PENDING" | "IN_PROGRESS" | "COMPLETED";

/**
 * Response format for quiz list item
 */
interface QuizListItem {
  id: string;
  title: string;
  description?: string;
  timePerQuestion: number;
  maxAttempts: number;
  totalQuestions: number;
  totalPoints: number;
  status: QuizStatus;
  score?: number;
  maxScore?: number;
  startedAt?: string;
  completedAt?: string;
  attemptsUsed: number;
}

interface QuizzesListResponse {
  quizzes: QuizListItem[];
  meta: {
    total: number;
    pending: number;
    inProgress: number;
    completed: number;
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

    // Get status filter from query params
    const { searchParams } = new URL(request.url);
    const statusParam = searchParams.get("status")?.toUpperCase() as
      | QuizStatus
      | undefined;

    // Validate status param
    if (
      statusParam &&
      !["PENDING", "IN_PROGRESS", "COMPLETED"].includes(statusParam)
    ) {
      return badRequestResponse(
        "Nevažeći status. Dozvoljene vrijednosti: PENDING, IN_PROGRESS, COMPLETED"
      );
    }

    // Find student with razred info
    const student = await prisma.student.findFirst({
      where: {
        userId: payload.userId,
        organizationId: payload.organizationId,
        status: "ACTIVE",
      },
      select: {
        id: true,
        razredStudents: {
          select: {
            razredId: true,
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

    // Get razred IDs for this student
    const razredIds = student.razredStudents.map((rs) => rs.razredId);

    if (razredIds.length === 0) {
      // Student not enrolled in any razred - return empty list
      return NextResponse.json({
        quizzes: [],
        meta: {
          total: 0,
          pending: 0,
          inProgress: 0,
          completed: 0,
        },
      });
    }

    // Fetch quizzes available to student (based on razred membership)
    const quizzes = await prisma.quiz.findMany({
      where: {
        organizationId: payload.organizationId,
        razredId: { in: razredIds },
        isActive: true,
      },
      include: {
        questions: {
          select: {
            id: true,
            points: true,
          },
        },
        attempts: {
          where: {
            studentId: student.id,
          },
          orderBy: {
            startedAt: "desc",
          },
          select: {
            id: true,
            status: true,
            totalScore: true,
            maxScore: true,
            startedAt: true,
            completedAt: true,
          },
        },
      },
      orderBy: {
        createdAt: "desc",
      },
    });

    // Process quizzes to determine status and include attempt info
    const quizItems: QuizListItem[] = quizzes.map((quiz) => {
      const attempts = quiz.attempts;
      const totalQuestions = quiz.questions.length;
      const totalPoints = quiz.questions.reduce((sum, q) => sum + q.points, 0);

      // Determine status based on attempts
      let status: QuizStatus;
      const latestAttempt = attempts[0];

      if (!latestAttempt) {
        status = "PENDING";
      } else if (latestAttempt.status === "IN_PROGRESS") {
        status = "IN_PROGRESS";
      } else {
        status = "COMPLETED";
      }

      // Find best completed attempt score
      const completedAttempts = attempts.filter(
        (a) => a.status === "COMPLETED"
      );
      const bestAttempt = completedAttempts.reduce(
        (best, current) =>
          current.totalScore > (best?.totalScore || 0) ? current : best,
        completedAttempts[0]
      );

      return {
        id: quiz.id,
        title: quiz.title,
        description: quiz.description || undefined,
        timePerQuestion: quiz.timePerQuestion,
        maxAttempts: quiz.maxAttempts,
        totalQuestions,
        totalPoints,
        status,
        score: bestAttempt?.totalScore,
        maxScore: bestAttempt?.maxScore || totalPoints,
        startedAt: latestAttempt?.startedAt?.toISOString(),
        completedAt: bestAttempt?.completedAt?.toISOString(),
        attemptsUsed: completedAttempts.length,
      };
    });

    // Filter by status if provided
    const filteredQuizzes = statusParam
      ? quizItems.filter((q) => q.status === statusParam)
      : quizItems;

    // Calculate meta stats
    const meta = {
      total: quizItems.length,
      pending: quizItems.filter((q) => q.status === "PENDING").length,
      inProgress: quizItems.filter((q) => q.status === "IN_PROGRESS").length,
      completed: quizItems.filter((q) => q.status === "COMPLETED").length,
    };

    const response: QuizzesListResponse = {
      quizzes: filteredQuizzes,
      meta,
    };

    logger.info(
      `Quizzes list fetched for studentId: ${student.id}, count: ${filteredQuizzes.length}`
    );

    return NextResponse.json(response);
  } catch (error) {
    logger.error("Error fetching quizzes list:", error);
    return internalErrorResponse("Greška prilikom dohvatanja kvizova");
  }
}
