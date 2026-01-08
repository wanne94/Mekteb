/**
 * Mobile Parent Child Details API Route
 *
 * GET /api/mobile/parent/children/:id - Get detailed info about a specific child
 */

import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { logger } from "@/lib/utils/logger";
import {
  verifyJwtToken,
  requireParentRole,
  notFoundResponse,
  unauthorizedResponse,
  internalErrorResponse,
} from "@/lib/middleware/jwt-auth";

/**
 * Response format for lesson completion
 */
interface CompletedLesson {
  id: string;
  title: string;
  stepen: number;
  completedAt: string;
}

/**
 * Response format for quiz result
 */
interface QuizResult {
  id: string;
  quizId: string;
  quizTitle: string;
  totalScore: number;
  maxScore: number;
  percentage: number;
  completedAt: string | null;
  status: string;
}

/**
 * Response format for student note
 */
interface StudentNoteItem {
  id: string;
  category: string;
  content: string;
  createdAt: string;
  mualim: {
    id: string;
    firstName: string;
    lastName: string;
  };
}

/**
 * Response format for child details
 */
interface ChildDetailsResponse {
  id: string;
  firstName: string;
  lastName: string;
  stepen: number;
  profileImage: string | null;
  progress: {
    totalLessons: number;
    completedLessons: number;
    percentage: number;
  };
  mualim: {
    id: string;
    firstName: string;
    lastName: string;
  } | null;
  completedLessons: CompletedLesson[];
  quizResults: QuizResult[];
  notes: StudentNoteItem[];
}

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id: childId } = await params;

    // Verify JWT token
    const authResult = verifyJwtToken(request);
    if (!authResult.success) {
      return NextResponse.json(
        { error: authResult.error },
        { status: authResult.status }
      );
    }

    const { payload } = authResult;

    // Verify user has RODITELJ role
    const roleError = requireParentRole(payload);
    if (roleError) {
      return NextResponse.json(
        { error: roleError.error },
        { status: roleError.status }
      );
    }

    // Find parent
    const parent = await prisma.parent.findFirst({
      where: {
        userId: payload.userId,
        organizationId: payload.organizationId,
      },
      select: {
        id: true,
      },
    });

    if (!parent) {
      logger.warn(
        `Parent not found for userId: ${payload.userId} in org: ${payload.organizationId}`
      );
      return notFoundResponse("Roditelj nije pronadjen");
    }

    // Find child with ownership check
    const child = await prisma.student.findFirst({
      where: {
        id: childId,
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
        lessonCompletions: {
          include: {
            lesson: {
              select: {
                id: true,
                title: true,
                stepen: true,
              },
            },
          },
          orderBy: {
            completedAt: "desc",
          },
        },
        quizAttempts: {
          include: {
            quiz: {
              select: {
                id: true,
                title: true,
              },
            },
          },
          orderBy: {
            startedAt: "desc",
          },
        },
        studentNotes: {
          where: {
            isPrivate: false, // Only non-private notes visible to parents
          },
          include: {
            mualim: {
              select: {
                id: true,
                firstName: true,
                lastName: true,
              },
            },
          },
          orderBy: {
            createdAt: "desc",
          },
          take: 20, // Limit to last 20 notes
        },
      },
    });

    if (!child) {
      logger.warn(`Child not found: ${childId}`);
      return notFoundResponse("Dijete nije pronadjeno");
    }

    // Ownership check: parent must be the child's parent
    if (child.parentId !== parent.id) {
      logger.warn(
        `Unauthorized access attempt: parentId ${parent.id} tried to access child ${childId}`
      );
      return unauthorizedResponse("Nemate pristup ovom djetetu");
    }

    // Get total lessons for child's stepen
    const totalLessons = await prisma.lesson.count({
      where: {
        stepen: child.stepen,
      },
    });

    // Count completed lessons for current stepen
    const completedLessonsForStepen = child.lessonCompletions.filter(
      (completion) => completion.lesson.stepen === child.stepen
    ).length;

    const percentage =
      totalLessons > 0
        ? Math.round((completedLessonsForStepen / totalLessons) * 100)
        : 0;

    // Map completed lessons
    const completedLessons: CompletedLesson[] = child.lessonCompletions.map(
      (completion) => ({
        id: completion.lesson.id,
        title: completion.lesson.title,
        stepen: completion.lesson.stepen,
        completedAt: completion.completedAt.toISOString(),
      })
    );

    // Map quiz results
    const quizResults: QuizResult[] = child.quizAttempts.map((attempt) => {
      const percentage =
        attempt.maxScore > 0
          ? Math.round((attempt.totalScore / attempt.maxScore) * 100)
          : 0;

      return {
        id: attempt.id,
        quizId: attempt.quiz.id,
        quizTitle: attempt.quiz.title,
        totalScore: attempt.totalScore,
        maxScore: attempt.maxScore,
        percentage,
        completedAt: attempt.completedAt?.toISOString() || null,
        status: attempt.status,
      };
    });

    // Map notes
    const notes: StudentNoteItem[] = child.studentNotes.map((note) => ({
      id: note.id,
      category: note.category,
      content: note.content,
      createdAt: note.createdAt.toISOString(),
      mualim: {
        id: note.mualim.id,
        firstName: note.mualim.firstName,
        lastName: note.mualim.lastName,
      },
    }));

    // Build response
    const response: ChildDetailsResponse = {
      id: child.id,
      firstName: child.firstName,
      lastName: child.lastName,
      stepen: child.stepen,
      profileImage: child.profileImage,
      progress: {
        totalLessons,
        completedLessons: completedLessonsForStepen,
        percentage,
      },
      mualim: child.mualim
        ? {
            id: child.mualim.id,
            firstName: child.mualim.firstName,
            lastName: child.mualim.lastName,
          }
        : null,
      completedLessons,
      quizResults,
      notes,
    };

    logger.info(
      `Child details fetched for childId: ${childId} by parentId: ${parent.id}`
    );

    return NextResponse.json(response);
  } catch (error) {
    logger.error("Error fetching child details:", error);
    return internalErrorResponse("Greska prilikom dohvatanja detalja djeteta");
  }
}
