/**
 * Quiz Leaderboard API Route
 *
 * GET /api/quizzes/[id]/leaderboard - Get quiz leaderboard
 */

import { NextRequest, NextResponse } from 'next/server';
import { getQuizLeaderboard } from '../../../../../lib/db/quizzes';
import { logger } from '../../../../../lib/utils/logger';

interface RouteContext {
  params: Promise<{ id: string }>;
}

/**
 * GET /api/quizzes/[id]/leaderboard
 */
export async function GET(request: NextRequest, context: RouteContext) {
  try {
    const { id: quizId } = await context.params;

    const leaderboard = await getQuizLeaderboard(quizId);

    return NextResponse.json(leaderboard);
  } catch (error) {
    logger.error('Error fetching quiz leaderboard:', error);
    return NextResponse.json(
      { error: 'Failed to fetch quiz leaderboard' },
      { status: 500 }
    );
  }
}
