/**
 * Mobile Quiz Detail API Route
 *
 * GET /api/mobile/quizzes/:id - Get quiz details with questions
 *
 * Notes:
 * - If quiz is IN_PROGRESS or PENDING, returns questions without correct answers
 * - If quiz is COMPLETED, returns questions with correct answers and student's responses
 * - Automatically creates or resumes an attempt if not completed
 */

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { logger } from "@/lib/utils/logger";
import {
  verifyJwtToken,
  requireStudentRole,
  notFoundResponse,
  unauthorizedResponse,
  badRequestResponse,
  internalErrorResponse,
} from "@/lib/middleware/jwt-auth";

/**
 * Response format for quiz question
 */
interface QuizQuestionResponse {
  id: string;
  questionText: string;
  type: "MULTIPLE_CHOICE" | "TRUE_FALSE";
  options: string[];
  points: number;
  orderIndex: number;
  // Only included if quiz is completed
  correctAnswer?: number;
  selectedAnswer?: number;
  isCorrect?: boolean;
  pointsEarned?: number;
}

interface QuizDetailResponse {
  id: string;
  title: string;
  description?: string;
  timePerQuestion: number;
  maxAttempts: number;
  totalQuestions: number;
  totalPoints: number;
  status: "PENDING" | "IN_PROGRESS" | "COMPLETED";
  attemptId?: string;
  questions: QuizQuestionResponse[];
  score?: number;
  maxScore?: number;
  startedAt?: string;
  completedAt?: string;
  attemptsUsed: number;
  attemptsRemaining: number;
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

    // Get quiz ID from params
    const params = await context.params;
    const quizId = params.id;

    if (!quizId) {
      return badRequestResponse("ID kviza je obavezan");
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

    // Fetch quiz with questions and attempts
    const quiz = await prisma.quiz.findFirst({
      where: {
        id: quizId,
        organizationId: payload.organizationId,
        razredId: { in: razredIds },
        isActive: true,
      },
      include: {
        questions: {
          orderBy: {
            orderIndex: "asc",
          },
        },
        attempts: {
          where: {
            studentId: student.id,
          },
          orderBy: {
            startedAt: "desc",
          },
          include: {
            answers: true,
          },
        },
      },
    });

    if (!quiz) {
      return notFoundResponse("Kviz nije pronađen ili nemate pristup");
    }

    // Calculate totals
    const totalQuestions = quiz.questions.length;
    const totalPoints = quiz.questions.reduce((sum, q) => sum + q.points, 0);

    // Get attempts info
    const attempts = quiz.attempts;
    const completedAttempts = attempts.filter((a) => a.status === "COMPLETED");
    const attemptsUsed = completedAttempts.length;
    const attemptsRemaining = Math.max(0, quiz.maxAttempts - attemptsUsed);

    // Find current or latest attempt
    let currentAttempt = attempts.find((a) => a.status === "IN_PROGRESS");
    const latestCompletedAttempt = completedAttempts[0];

    // Determine quiz status for this student
    let status: "PENDING" | "IN_PROGRESS" | "COMPLETED";

    if (currentAttempt) {
      status = "IN_PROGRESS";
    } else if (latestCompletedAttempt && attemptsRemaining === 0) {
      status = "COMPLETED";
    } else if (latestCompletedAttempt) {
      // Has completed attempts but can try again
      status = "PENDING";
    } else {
      status = "PENDING";
    }

    // If PENDING and has remaining attempts, create new attempt automatically
    if (status === "PENDING" && attemptsRemaining > 0) {
      currentAttempt = await prisma.quizAttempt.create({
        data: {
          quizId: quiz.id,
          studentId: student.id,
          maxScore: totalPoints,
          status: "IN_PROGRESS",
        },
        include: {
          answers: true,
        },
      });
      status = "IN_PROGRESS";
      logger.info(
        `New quiz attempt created for studentId: ${student.id}, quizId: ${quiz.id}`
      );
    }

    // Build questions response
    const questions: QuizQuestionResponse[] = quiz.questions.map((q) => {
      const baseQuestion = {
        id: q.id,
        questionText: q.questionText,
        type: q.type,
        options: q.options as string[],
        points: q.points,
        orderIndex: q.orderIndex,
      };

      // If completed, include answers and results
      if (status === "COMPLETED" && latestCompletedAttempt) {
        const answer = latestCompletedAttempt.answers.find(
          (a) => a.questionId === q.id
        );
        return {
          ...baseQuestion,
          correctAnswer: q.correctAnswer,
          selectedAnswer: answer?.selectedAnswer ?? undefined,
          isCorrect: answer?.isCorrect ?? false,
          pointsEarned: answer?.pointsEarned ?? 0,
        };
      }

      // For IN_PROGRESS, include any existing answers (for resume)
      if (status === "IN_PROGRESS" && currentAttempt) {
        const answer = currentAttempt.answers.find(
          (a) => a.questionId === q.id
        );
        if (answer) {
          return {
            ...baseQuestion,
            selectedAnswer: answer.selectedAnswer ?? undefined,
          };
        }
      }

      return baseQuestion;
    });

    // Build response
    const response: QuizDetailResponse = {
      id: quiz.id,
      title: quiz.title,
      description: quiz.description || undefined,
      timePerQuestion: quiz.timePerQuestion,
      maxAttempts: quiz.maxAttempts,
      totalQuestions,
      totalPoints,
      status,
      attemptId: currentAttempt?.id || latestCompletedAttempt?.id,
      questions,
      score: latestCompletedAttempt?.totalScore,
      maxScore: latestCompletedAttempt?.maxScore || totalPoints,
      startedAt:
        currentAttempt?.startedAt?.toISOString() ||
        latestCompletedAttempt?.startedAt?.toISOString(),
      completedAt: latestCompletedAttempt?.completedAt?.toISOString(),
      attemptsUsed,
      attemptsRemaining,
    };

    logger.info(
      `Quiz detail fetched for quizId: ${quizId}, studentId: ${student.id}, status: ${status}`
    );

    return NextResponse.json(response);
  } catch (error) {
    logger.error("Error fetching quiz detail:", error);
    return internalErrorResponse("Greška prilikom dohvatanja kviza");
  }
}
