/**
 * Mobile Quiz Leaderboard API Route
 *
 * GET /api/mobile/quizzes/[id]/leaderboard - Get quiz leaderboard
 *
 * Accessible by: DIJETE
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
 * Leaderboard entry type
 */
interface LeaderboardEntry {
  rank: number;
  studentId: string;
  studentName: string;
  totalScore: number;
  maxScore: number;
  percentage: number;
  completedAt: string;
  isCurrentUser: boolean;
}

/**
 * GET /api/mobile/quizzes/[id]/leaderboard
 * Get quiz leaderboard
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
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

    const { id: quizId } = await params;

    // Find current student
    const currentStudent = await prisma.student.findFirst({
      where: {
        userId: payload.userId,
        organizationId: payload.organizationId,
        status: "ACTIVE",
      },
      select: {
        id: true,
      },
    });

    if (!currentStudent) {
      logger.warn(
        `Student not found for userId: ${payload.userId} in org: ${payload.organizationId}`
      );
      return notFoundResponse("Ucenik nije pronadjen");
    }

    // Verify quiz exists in the organization
    const quiz = await prisma.quiz.findFirst({
      where: {
        id: quizId,
        organizationId: payload.organizationId,
      },
      select: {
        id: true,
        title: true,
        questions: {
          select: {
            points: true,
          },
        },
      },
    });

    if (!quiz) {
      logger.warn(`Quiz not found: ${quizId} in org: ${payload.organizationId}`);
      return notFoundResponse("Kviz nije pronadjen");
    }

    // Calculate max possible score
    const maxPossibleScore = quiz.questions.reduce(
      (sum, q) => sum + (q.points || 1),
      0
    );

    // Get all completed attempts for this quiz
    const attempts = await prisma.quizAttempt.findMany({
      where: {
        quizId,
        status: "COMPLETED",
      },
      include: {
        student: {
          select: {
            id: true,
            firstName: true,
            lastName: true,
          },
        },
      },
      orderBy: [{ totalScore: "desc" }, { completedAt: "asc" }],
    });

    // Group by student and keep only the best attempt
    const bestAttempts = new Map<string, (typeof attempts)[0]>();

    for (const attempt of attempts) {
      const existing = bestAttempts.get(attempt.studentId);
      if (!existing || attempt.totalScore > existing.totalScore) {
        bestAttempts.set(attempt.studentId, attempt);
      }
    }

    // Sort by score and time
    const sorted = Array.from(bestAttempts.values()).sort((a, b) => {
      if (b.totalScore !== a.totalScore) {
        return b.totalScore - a.totalScore;
      }
      return (
        new Date(a.completedAt!).getTime() - new Date(b.completedAt!).getTime()
      );
    });

    // Build leaderboard entries
    const leaderboard: LeaderboardEntry[] = sorted.map((attempt, index) => ({
      rank: index + 1,
      studentId: attempt.student.id,
      studentName: `${attempt.student.firstName} ${attempt.student.lastName}`,
      totalScore: attempt.totalScore,
      maxScore: maxPossibleScore,
      percentage:
        maxPossibleScore > 0
          ? Math.round((attempt.totalScore / maxPossibleScore) * 100)
          : 0,
      completedAt: attempt.completedAt!.toISOString(),
      isCurrentUser: attempt.studentId === currentStudent.id,
    }));

    // Find current user's position
    const currentUserEntry = leaderboard.find(
      (entry) => entry.studentId === currentStudent.id
    );

    // Build response
    const response = {
      quizId: quiz.id,
      quizTitle: quiz.title,
      maxPossibleScore,
      totalParticipants: leaderboard.length,
      currentUserRank: currentUserEntry?.rank || null,
      leaderboard: leaderboard.slice(0, 20), // Top 20
    };

    logger.info(
      `Leaderboard fetched for quizId: ${quizId} by studentId: ${currentStudent.id}`
    );

    return NextResponse.json(response);
  } catch (error) {
    logger.error("Error fetching quiz leaderboard:", error);
    return internalErrorResponse("Greska prilikom dohvatanja rang liste");
  }
}
