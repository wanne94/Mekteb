/**
 * Quiz Attempt API Route
 *
 * GET /api/quiz-attempts/[id] - Get attempt details
 * PUT /api/quiz-attempts/[id] - Complete attempt
 */

import { NextRequest, NextResponse } from 'next/server';
import { getAttemptById, completeAttempt } from '../../../../lib/db/quizzes';
import { logger } from '../../../../lib/utils/logger';

interface RouteContext {
  params: Promise<{ id: string }>;
}

/**
 * GET /api/quiz-attempts/[id]
 */
export async function GET(request: NextRequest, context: RouteContext) {
  try {
    const { id: attemptId } = await context.params;

    const attempt = await getAttemptById(attemptId);

    if (!attempt) {
      return NextResponse.json({ error: 'Attempt not found' }, { status: 404 });
    }

    return NextResponse.json(attempt);
  } catch (error) {
    logger.error('Error fetching quiz attempt:', error);
    return NextResponse.json(
      { error: 'Failed to fetch quiz attempt' },
      { status: 500 }
    );
  }
}

/**
 * PUT /api/quiz-attempts/[id]
 * Complete the attempt
 */
export async function PUT(request: NextRequest, context: RouteContext) {
  try {
    const { id: attemptId } = await context.params;

    const attempt = await completeAttempt(attemptId);

    logger.info(`Completed quiz attempt: ${attemptId}`);
    return NextResponse.json(attempt);
  } catch (error) {
    logger.error('Error completing quiz attempt:', error);
    return NextResponse.json(
      { error: 'Failed to complete quiz attempt' },
      { status: 500 }
    );
  }
}
