/**
 * Quiz Attempts API Route
 *
 * GET /api/quizzes/[id]/attempts - Get all attempts for a quiz
 * POST /api/quizzes/[id]/attempts - Start a new attempt
 */

import { NextRequest, NextResponse } from 'next/server';
import {
  getQuizAttempts,
  createAttempt,
  getStudentAttemptCount,
  getQuizById,
} from '../../../../../lib/db/quizzes';
import { logger } from '../../../../../lib/utils/logger';

interface RouteContext {
  params: Promise<{ id: string }>;
}

/**
 * GET /api/quizzes/[id]/attempts
 */
export async function GET(request: NextRequest, context: RouteContext) {
  try {
    const { id: quizId } = await context.params;

    const attempts = await getQuizAttempts(quizId);

    return NextResponse.json(attempts);
  } catch (error) {
    logger.error('Error fetching quiz attempts:', error);
    return NextResponse.json(
      { error: 'Failed to fetch quiz attempts' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/quizzes/[id]/attempts
 * Body: { studentId: string }
 */
export async function POST(request: NextRequest, context: RouteContext) {
  try {
    const { id: quizId } = await context.params;
    const body = await request.json();

    if (!body.studentId || !body.organizationId) {
      return NextResponse.json(
        { error: 'studentId and organizationId are required' },
        { status: 400 }
      );
    }

    // Provjeri da li kviz postoji i da li je aktivan
    const quiz = await getQuizById(quizId, body.organizationId);
    if (!quiz) {
      return NextResponse.json({ error: 'Quiz not found' }, { status: 404 });
    }

    if (!quiz.isActive) {
      return NextResponse.json(
        { error: 'Quiz is not active' },
        { status: 400 }
      );
    }

    // Provjeri broj pokušaja
    const attemptCount = await getStudentAttemptCount(body.studentId, quizId);
    if (attemptCount >= quiz.maxAttempts) {
      return NextResponse.json(
        { error: 'Maximum attempts reached' },
        { status: 400 }
      );
    }

    const attempt = await createAttempt(quizId, body.studentId);

    logger.info(
      `Created new quiz attempt: ${attempt.id} for student: ${body.studentId}`
    );
    return NextResponse.json(attempt, { status: 201 });
  } catch (error) {
    logger.error('Error creating quiz attempt:', error);
    return NextResponse.json(
      { error: 'Failed to create quiz attempt' },
      { status: 500 }
    );
  }
}
