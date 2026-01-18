/**
 * Mobile Quiz Submit API Route
 *
 * POST /api/mobile/quizzes/:id/submit - Submit quiz answers and calculate score
 *
 * Request body:
 * {
 *   attemptId: string,
 *   answers: Array<{ questionId: string, selectedAnswer?: number, answer?: number }>
 * }
 *
 * Note: Supports both 'selectedAnswer' and 'answer' field names for backwards compatibility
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

interface AnswerInput {
  questionId: string;
  selectedAnswer?: number;
  answer?: number | string; // Mobile app sends 'answer' instead of 'selectedAnswer'
}

interface SubmitRequestBody {
  attemptId: string;
  answers: AnswerInput[];
}

interface QuestionResult {
  questionId: string;
  questionText: string;
  options: string[];
  selectedAnswer: number;
  correctAnswer: number;
  isCorrect: boolean;
  pointsEarned: number;
  maxPoints: number;
}

interface SubmitResponse {
  success: boolean;
  message: string;
  attemptId: string;
  results: {
    totalScore: number;
    maxScore: number;
    percentage: number;
    correctCount: number;
    totalQuestions: number;
    questions: QuestionResult[];
  };
  completedAt: string;
}

interface RouteContext {
  params: Promise<{ id: string }>;
}

export async function POST(request: NextRequest, context: RouteContext) {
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

    // Parse request body
    let body: SubmitRequestBody;
    try {
      body = await request.json();
    } catch {
      return badRequestResponse("Nevažeći JSON format");
    }

    const { attemptId, answers } = body;

    // Validate request body
    if (!attemptId) {
      return badRequestResponse("attemptId je obavezan");
    }

    if (!answers || !Array.isArray(answers)) {
      return badRequestResponse("answers mora biti niz odgovora");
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

    // Fetch attempt with quiz and questions
    const attempt = await prisma.quizAttempt.findFirst({
      where: {
        id: attemptId,
        quizId: quizId,
        studentId: student.id,
      },
      include: {
        quiz: {
          include: {
            questions: {
              orderBy: {
                orderIndex: "asc",
              },
            },
          },
        },
        answers: true,
      },
    });

    if (!attempt) {
      return notFoundResponse("Pokušaj kviza nije pronađen");
    }

    // Verify quiz belongs to student's razred
    if (!razredIds.includes(attempt.quiz.razredId)) {
      return NextResponse.json(
        { error: "Nemate pristup ovom kvizu" },
        { status: 403 }
      );
    }

    // Check if attempt is already completed
    if (attempt.status === "COMPLETED") {
      return badRequestResponse("Ovaj pokušaj kviza je već završen");
    }

    // Process answers and calculate scores
    const questionResults: QuestionResult[] = [];
    let totalScore = 0;
    let correctCount = 0;
    const maxScore = attempt.quiz.questions.reduce(
      (sum, q) => sum + q.points,
      0
    );

    // Create a map of answers for quick lookup
    // Support both 'selectedAnswer' and 'answer' field names (mobile sends 'answer')
    const answersMap = new Map(
      answers.map((a) => {
        const answerValue = a.selectedAnswer ?? (typeof a.answer === 'number' ? a.answer : parseInt(a.answer as string, 10));
        return [a.questionId, answerValue];
      })
    );

    // Process each question
    for (const question of attempt.quiz.questions) {
      const selectedAnswer = answersMap.get(question.id);
      const isCorrect =
        selectedAnswer !== undefined &&
        selectedAnswer === question.correctAnswer;
      const pointsEarned = isCorrect ? question.points : 0;

      if (isCorrect) {
        correctCount++;
        totalScore += pointsEarned;
      }

      questionResults.push({
        questionId: question.id,
        questionText: question.questionText,
        options: (question.options as string[]) || [],
        selectedAnswer: selectedAnswer ?? -1,
        correctAnswer: question.correctAnswer,
        isCorrect,
        pointsEarned,
        maxPoints: question.points,
      });
    }

    // Calculate percentage
    const percentage =
      maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;

    // Use transaction to update attempt and create/update answers
    const completedAt = new Date();

    await prisma.$transaction(async (tx) => {
      // Update or create answers
      for (const result of questionResults) {
        await tx.quizAnswer.upsert({
          where: {
            attemptId_questionId: {
              attemptId: attempt.id,
              questionId: result.questionId,
            },
          },
          create: {
            attemptId: attempt.id,
            questionId: result.questionId,
            selectedAnswer:
              result.selectedAnswer >= 0 ? result.selectedAnswer : null,
            isCorrect: result.isCorrect,
            pointsEarned: result.pointsEarned,
          },
          update: {
            selectedAnswer:
              result.selectedAnswer >= 0 ? result.selectedAnswer : null,
            isCorrect: result.isCorrect,
            pointsEarned: result.pointsEarned,
          },
        });
      }

      // Update attempt status
      await tx.quizAttempt.update({
        where: { id: attempt.id },
        data: {
          status: "COMPLETED",
          completedAt,
          totalScore,
          maxScore,
        },
      });
    });

    logger.info(
      `Quiz submitted for attemptId: ${attemptId}, studentId: ${student.id}, score: ${totalScore}/${maxScore}`
    );

    const response: SubmitResponse = {
      success: true,
      message: "Kviz uspješno završen",
      attemptId: attempt.id,
      results: {
        totalScore,
        maxScore,
        percentage,
        correctCount,
        totalQuestions: attempt.quiz.questions.length,
        questions: questionResults,
      },
      completedAt: completedAt.toISOString(),
    };

    return NextResponse.json(response);
  } catch (error) {
    logger.error("Error submitting quiz:", error);
    return internalErrorResponse("Greška prilikom slanja kviza");
  }
}
