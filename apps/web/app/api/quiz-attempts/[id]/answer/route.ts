/**
 * Quiz Answer API Route
 *
 * POST /api/quiz-attempts/[id]/answer - Submit an answer
 */

import { NextRequest, NextResponse } from 'next/server';
import { submitAnswer, getAttemptById } from '../../../../../lib/db/quizzes';
import { logger } from '../../../../../lib/utils/logger';

interface RouteContext {
  params: Promise<{ id: string }>;
}

/**
 * POST /api/quiz-attempts/[id]/answer
 * Body: { questionId: string, selectedAnswer: number }
 */
export async function POST(request: NextRequest, context: RouteContext) {
  try {
    const { id: attemptId } = await context.params;
    const body = await request.json();

    if (!body.questionId || body.selectedAnswer === undefined) {
      return NextResponse.json(
        { error: 'questionId and selectedAnswer are required' },
        { status: 400 }
      );
    }

    // Provjeri da li je pokušaj još uvijek u toku
    const attempt = await getAttemptById(attemptId);
    if (!attempt) {
      return NextResponse.json({ error: 'Attempt not found' }, { status: 404 });
    }

    if (attempt.status === 'COMPLETED') {
      return NextResponse.json(
        { error: 'Attempt is already completed' },
        { status: 400 }
      );
    }

    const answer = await submitAnswer(
      attemptId,
      body.questionId,
      body.selectedAnswer
    );

    logger.info(
      `Submitted answer for attempt: ${attemptId}, question: ${body.questionId}`
    );
    return NextResponse.json(answer);
  } catch (error) {
    logger.error('Error submitting answer:', error);
    return NextResponse.json(
      { error: 'Failed to submit answer' },
      { status: 500 }
    );
  }
}
